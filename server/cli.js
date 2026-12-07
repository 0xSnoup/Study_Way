#!/usr/bin/env node
/**
 * StudyWay Tunisie - Outils de base de données
 *   node server/cli.js init
 *   node server/cli.js create-admin <email> <mot_de_passe> ["Nom"]
 *   node server/cli.js list-users
 *   node server/cli.js backup
 *   node server/cli.js reset --yes
 */
const fs = require('fs');
const path = require('path');
const { loadEnv, getConfig } = require('./config');
loadEnv();
const config = getConfig();
const { openDatabase, sqliteAvailable } = require('./db');
const { createApi } = require('./api');

(async () => {
  const [cmd, ...args] = process.argv.slice(2);
  if (!sqliteAvailable) { console.error('❌ Node.js 22.5 ou plus récent est requis (module node:sqlite).'); process.exit(1); }

  if (cmd === 'reset') {
    if (args[0] !== '--yes') { console.error('⚠️  Cette commande supprime TOUTES les données. Relancez avec --yes pour confirmer.'); process.exit(1); }
    for (const f of [config.dbPath, config.dbPath + '-wal', config.dbPath + '-shm']) if (fs.existsSync(f)) fs.unlinkSync(f);
    console.log('🗑️  Base supprimée.');
  }
  if (cmd === 'backup') {
    if (!fs.existsSync(config.dbPath)) { console.error('Aucune base à sauvegarder.'); process.exit(1); }
    const dir = path.join(path.dirname(config.dbPath), 'backups'); fs.mkdirSync(dir, { recursive: true });
    const tmpDb = openDatabase(config.dbPath); tmpDb.exec('PRAGMA wal_checkpoint(TRUNCATE)'); tmpDb.close();
    const out = path.join(dir, `studyway-${new Date().toISOString().replace(/[:.]/g, '-')}.db`);
    fs.copyFileSync(config.dbPath, out); console.log('💾 Sauvegarde créée :', out); return;
  }

  const db = openDatabase(config.dbPath);
  const api = createApi(db, config);

  if (cmd === 'init' || cmd === 'reset') {
    await api.seed();
    console.log('✅ Base initialisée :', config.dbPath);
  } else if (cmd === 'create-admin') {
    const [email, password, name] = args;
    if (!email || !password) { console.error('Usage : node server/cli.js create-admin <email> <mot_de_passe> ["Nom"]'); process.exit(1); }
    if (password.length < 8) { console.error('Le mot de passe doit comporter au moins 8 caractères.'); process.exit(1); }
    await api.createUser({ name: name || 'Administrateur', email, password, role: 'admin' });
    console.log('✅ Administrateur créé :', email);
  } else if (cmd === 'list-users') {
    console.table(api.queries.listUsers.all());
  } else {
    console.log('Commandes : init | create-admin <email> <mdp> ["Nom"] | list-users | backup | reset --yes');
  }
})().catch(e => { console.error('❌', e.message); process.exit(1); });
