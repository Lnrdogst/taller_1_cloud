const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const DB_PATH = path.join(__dirname, 'data', 'database.sqlite');

function openDatabase() {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) return reject(err);
      resolve(db);
    });
  });
}

async function initialize() {
  // Ensure directory exists
  const fs = require('fs');
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const db = await openDatabase();

  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE
    )
  `;

  return new Promise((resolve, reject) => {
    db.run(createUsersTable, (err) => {
      if (err) return reject(err);
      db.close((cerr) => {
        if (cerr) return reject(cerr);
        resolve();
      });
    });
  });
}

function getDBConnection() {
  // Return a new connection each time (sqlite3 is file-based)
  return new sqlite3.Database(DB_PATH);
}

module.exports = {
  initialize,
  getDBConnection,
};
