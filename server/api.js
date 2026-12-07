/**
 * StudyWay Tunisie - API d'authentification et de données utilisateur
 *   GET  /api/health
 *   POST /api/auth/register | /api/auth/login | /api/auth/logout      GET /api/auth/me
 *   GET  /api/data            PUT/DELETE /api/data/:key
 *   GET  /api/admin/users     (administrateur uniquement)
 */
const crypto = require('crypto');
const { promisify } = require('util');
const scrypt = promisify(crypto.scrypt);

const COOKIE = 'sw_session';
const SYNC_KEYS = new Set(['profile', 'apps', 'favs', 'cmp', 'checked_docs', 'preferred_currency']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD = 8;

function createApi(db, config) {
  const sessionMs = (config.sessionDays || 30) * 86400000;

  // ---------- Utilitaires ----------
  const send = (res, code, obj, headers = {}) => {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
    res.end(JSON.stringify(obj));
  };

  const hits = new Map();
  const limited = (key, max = 10, windowMs = 60000) => {
    const now = Date.now();
    const arr = (hits.get(key) || []).filter(t => now - t < windowMs);
    arr.push(now);
    hits.set(key, arr);
    return arr.length > max;
  };
  setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (!v.some(t => now - t < 60000)) hits.delete(k); }, 300000).unref();

  const readJson = (req, limit = 200000) => new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', c => { raw += c; if (raw.length > limit) { reject(Object.assign(new Error('too large'), { code: 413 })); req.destroy(); } });
    req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(Object.assign(new Error('bad json'), { code: 400 })); } });
    req.on('error', reject);
  });

  const parseCookies = (req) => Object.fromEntries((req.headers.cookie || '').split(';').map(c => c.trim().split('=')).filter(p => p[0]).map(([k, ...v]) => [k, decodeURIComponent(v.join('='))]));

  const cookieHeader = (value, maxAgeSec) =>
    `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}${config.cookieSecure ? '; Secure' : ''}`;

  const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

  async function hashPassword(password) {
    const salt = crypto.randomBytes(16);
    const key = await scrypt(password, salt, 64);
    return `scrypt$${salt.toString('hex')}$${key.toString('hex')}`;
  }
  async function verifyPassword(password, stored) {
    const [scheme, saltHex, hashHex] = String(stored).split('$');
    if (scheme !== 'scrypt') return false;
    const expected = Buffer.from(hashHex, 'hex');
    const key = await scrypt(password, Buffer.from(saltHex, 'hex'), expected.length);
    return crypto.timingSafeEqual(key, expected);
  }

  const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, phone: u.phone, level: u.level, country: u.country });

  // ---------- Requêtes préparées ----------
  const q = {
    userByEmail: db.prepare('SELECT * FROM users WHERE email = ?'),
    userById: db.prepare('SELECT * FROM users WHERE id = ?'),
    insertUser: db.prepare('INSERT INTO users (name, email, password_hash, role, phone, level, country) VALUES (?,?,?,?,?,?,?)'),
    touchLogin: db.prepare("UPDATE users SET last_login_at = datetime('now') WHERE id = ?"),
    insertSession: db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, user_agent) VALUES (?,?,?,?)'),
    sessionUser: db.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?'),
    deleteSession: db.prepare('DELETE FROM sessions WHERE token_hash = ?'),
    purgeSessions: db.prepare('DELETE FROM sessions WHERE expires_at <= ?'),
    allData: db.prepare('SELECT key, value FROM user_data WHERE user_id = ?'),
    upsertData: db.prepare("INSERT INTO user_data (user_id, key, value, updated_at) VALUES (?,?,?,datetime('now')) ON CONFLICT(user_id, key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"),
    deleteData: db.prepare('DELETE FROM user_data WHERE user_id = ? AND key = ?'),
    listUsers: db.prepare('SELECT id, name, email, role, created_at, last_login_at FROM users ORDER BY id'),
    countUsers: db.prepare('SELECT COUNT(*) AS n FROM users')
  };
  q.purgeSessions.run(Date.now());

  function currentUser(req) {
    const token = parseCookies(req)[COOKIE];
    if (!token) return null;
    return q.sessionUser.get(sha256(token), Date.now()) || null;
  }

  function startSession(req, res, user, status = 200) {
    const token = crypto.randomBytes(32).toString('hex');
    q.insertSession.run(sha256(token), user.id, Date.now() + sessionMs, String(req.headers['user-agent'] || '').slice(0, 200));
    q.touchLogin.run(user.id);
    send(res, status, { user: publicUser(user) }, { 'Set-Cookie': cookieHeader(token, Math.floor(sessionMs / 1000)) });
  }

  // ---------- Fonctions exposées au CLI / démarrage ----------
  async function createUser({ name, email, password, role = 'student', phone = '', level = '', country = '' }) {
    const hash = await hashPassword(password);
    const info = q.insertUser.run(name, email.toLowerCase(), hash, role, phone, level, country);
    return Number(info.lastInsertRowid);
  }

  async function seed() {
    if (config.adminEmail && config.adminPassword && !q.userByEmail.get(config.adminEmail.toLowerCase())) {
      await createUser({ name: 'Administrateur StudyWay', email: config.adminEmail, password: config.adminPassword, role: 'admin' });
      console.log(`👤 Compte administrateur créé : ${config.adminEmail}`);
    }
    if (config.seedDemo) {
      let created = false;
      db.prepare("UPDATE users SET name = ? WHERE email = 'etudiant@demo.tn' AND name = 'Youssef Ben Salem'").run('Mohamed Salah Boumaiza');
      if (!q.userByEmail.get('admin@studyway.tn')) {
        await createUser({ name: 'Administrateur StudyWay', email: 'admin@studyway.tn', password: 'admin123', role: 'admin' });
        created = true;
      }
      if (!q.userByEmail.get('etudiant@demo.tn')) {
        const id = await createUser({ name: 'Mohamed Salah Boumaiza', email: 'etudiant@demo.tn', password: 'etudiant123', level: 'Master', country: 'FR' });
        q.upsertData.run(id, 'profile', JSON.stringify({
          diploma: "Licence en Sciences de l'Informatique (FST)", specialty: 'Génie Logiciel', average: 14.2,
          level: 'Master', field: 'Informatique & IA', budgetEur: 14000, preferredCountries: ['FR', 'DE', 'CA'],
          languages: { fr: 'C1', en: 'B2', de: 'B1', it: 'A1' }
        }));
        created = true;
      }
      if (created) console.log('🧪 Comptes de démonstration créés (SEED_DEMO=true) : etudiant@demo.tn / admin@studyway.tn');
    }
  }

  // ---------- Routeur ----------
  async function handle(req, res, pathname) {
    const ip = req.socket.remoteAddress || 'x';
    const method = req.method;

    if (pathname === '/api/health' && method === 'GET') {
      return send(res, 200, { ok: true, db: true, demo: !!config.seedDemo });
    }

    // Protection CSRF : les requêtes qui modifient l'état doivent venir du même site
    if (method !== 'GET' && method !== 'HEAD') {
      const origin = req.headers.origin;
      if (origin) { try { if (new URL(origin).host !== req.headers.host) return send(res, 403, { error: 'Origine non autorisée.' }); } catch { return send(res, 403, { error: 'Origine invalide.' }); } }
    }

    try {
      // ----- Authentification -----
      if (pathname === '/api/auth/register' && method === 'POST') {
        if (limited('reg:' + ip, 8)) return send(res, 429, { error: 'Trop de tentatives. Réessayez dans une minute.' });
        const b = await readJson(req);
        const name = String(b.name || '').trim().slice(0, 100);
        const email = String(b.email || '').trim().toLowerCase().slice(0, 200);
        const password = String(b.password || '');
        if (!name) return send(res, 400, { error: 'Veuillez renseigner votre nom complet.' });
        if (!EMAIL_RE.test(email)) return send(res, 400, { error: 'Veuillez renseigner une adresse email valide.' });
        if (password.length < MIN_PASSWORD) return send(res, 400, { error: `Le mot de passe doit comporter au moins ${MIN_PASSWORD} caractères.` });
        if (password.length > 200) return send(res, 400, { error: 'Mot de passe trop long.' });
        if (q.userByEmail.get(email)) return send(res, 409, { error: 'Un compte existe déjà avec cette adresse email.' });

        const id = await createUser({
          name, email, password, role: 'student',
          phone: String(b.phone || '').slice(0, 30), level: String(b.level || '').slice(0, 60), country: String(b.country || '').slice(0, 4)
        });
        return startSession(req, res, q.userById.get(id), 201);
      }

      if (pathname === '/api/auth/login' && method === 'POST') {
        const b = await readJson(req);
        const email = String(b.email || '').trim().toLowerCase();
        if (limited('login:' + ip, 10) || limited('login:' + email, 10)) return send(res, 429, { error: 'Trop de tentatives. Réessayez dans une minute.' });
        const user = q.userByEmail.get(email);
        const ok = user ? await verifyPassword(String(b.password || ''), user.password_hash) : (await hashPassword('x'), false);
        if (!ok) return send(res, 401, { error: 'Email ou mot de passe incorrect.' });
        return startSession(req, res, user);
      }

      if (pathname === '/api/auth/logout' && method === 'POST') {
        const token = parseCookies(req)[COOKIE];
        if (token) q.deleteSession.run(sha256(token));
        return send(res, 200, { ok: true }, { 'Set-Cookie': cookieHeader('', 0) });
      }

      if (pathname === '/api/auth/me' && method === 'GET') {
        const u = currentUser(req);
        return send(res, 200, { user: u ? publicUser(u) : null });
      }

      // ----- Données utilisateur -----
      if (pathname === '/api/data' || pathname.startsWith('/api/data/')) {
        const u = currentUser(req);
        if (!u) return send(res, 401, { error: 'Non connecté.' });

        if (pathname === '/api/data' && method === 'GET') {
          const out = {};
          for (const row of q.allData.all(u.id)) { try { out[row.key] = JSON.parse(row.value); } catch { /* ignore */ } }
          return send(res, 200, { data: out });
        }
        const key = decodeURIComponent(pathname.slice('/api/data/'.length));
        if (!SYNC_KEYS.has(key)) return send(res, 400, { error: 'Clé non autorisée.' });
        if (method === 'PUT') {
          const b = await readJson(req);
          if (!('value' in b)) return send(res, 400, { error: 'Valeur manquante.' });
          const json = JSON.stringify(b.value);
          if (json.length > 150000) return send(res, 413, { error: 'Données trop volumineuses.' });
          q.upsertData.run(u.id, key, json);
          return send(res, 200, { ok: true });
        }
        if (method === 'DELETE') { q.deleteData.run(u.id, key); return send(res, 200, { ok: true }); }
      }

      // ----- Administration -----
      if (pathname === '/api/admin/users' && method === 'GET') {
        const u = currentUser(req);
        if (!u) return send(res, 401, { error: 'Non connecté.' });
        if (u.role !== 'admin') return send(res, 403, { error: 'Accès réservé aux administrateurs.' });
        return send(res, 200, { users: q.listUsers.all().map(r => ({ id: r.id, name: r.name, email: r.email, role: r.role, createdAt: r.created_at.replace(' ', 'T') + 'Z', lastLoginAt: r.last_login_at })) });
      }

      return send(res, 404, { error: 'Route inconnue.' });
    } catch (e) {
      if (e.code === 400) return send(res, 400, { error: 'Requête invalide.' });
      if (e.code === 413) return send(res, 413, { error: 'Requête trop volumineuse.' });
      console.error('[API]', e);
      return send(res, 500, { error: 'Erreur serveur.' });
    }
  }

  return { handle, seed, createUser, queries: q };
}

module.exports = { createApi };
