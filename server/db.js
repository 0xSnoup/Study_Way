/**
 * StudyWay Tunisie - Base de données (SQLite intégré à Node.js, aucune dépendance)
 * Nécessite Node.js 22.5 ou plus récent (module natif `node:sqlite`).
 */
const fs = require('fs');
const path = require('path');

let DatabaseSync = null;
try { ({ DatabaseSync } = require('node:sqlite')); } catch (e) { /* Node trop ancien */ }

const SCHEMA_VERSION = 1;

function migrate(db) {
  const { user_version: v } = db.prepare('PRAGMA user_version').get();
  if (v >= SCHEMA_VERSION) return;

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      name          TEXT    NOT NULL,
      email         TEXT    NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT    NOT NULL,
      role          TEXT    NOT NULL DEFAULT 'student' CHECK (role IN ('student','admin')),
      phone         TEXT    NOT NULL DEFAULT '',
      level         TEXT    NOT NULL DEFAULT '',
      country       TEXT    NOT NULL DEFAULT '',
      created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
      last_login_at TEXT
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT    PRIMARY KEY,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL,
      created_at TEXT    NOT NULL DEFAULT (datetime('now')),
      user_agent TEXT    NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

    -- Données personnelles de l'étudiant : profil, candidatures, favoris, comparateur, checklist...
    CREATE TABLE IF NOT EXISTS user_data (
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      key        TEXT    NOT NULL,
      value      TEXT    NOT NULL,
      updated_at TEXT    NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, key)
    );
  `);
  db.exec(`PRAGMA user_version = ${SCHEMA_VERSION}`);
}

function openDatabase(file) {
  if (!DatabaseSync) return null;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  migrate(db);
  return db;
}

module.exports = { openDatabase, sqliteAvailable: !!DatabaseSync };
