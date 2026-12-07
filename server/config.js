/**
 * StudyWay Tunisie - Configuration (fichier .env)
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

function loadEnv() {
  try {
    fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split('\n').forEach(l => {
      const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
      if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    });
  } catch (e) { /* pas de .env */ }
}

function getConfig() {
  const e = process.env;
  const dbPath = e.DATABASE_PATH ? path.resolve(ROOT, e.DATABASE_PATH) : path.join(ROOT, 'data', 'studyway.db');
  return {
    root: ROOT,
    dbPath,
    sessionDays: parseInt(e.SESSION_DAYS, 10) || 30,
    cookieSecure: e.COOKIE_SECURE === 'true',
    adminEmail: e.ADMIN_EMAIL || '',
    adminPassword: e.ADMIN_PASSWORD || '',
    seedDemo: e.SEED_DEMO === 'true'
  };
}

module.exports = { loadEnv, getConfig, ROOT };
