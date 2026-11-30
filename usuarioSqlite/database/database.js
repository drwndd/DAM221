
import * as SQLite from 'expo-sqlite';

let db;

export async function getDatabase() {

  if (!db) {
    db = await SQLite.openDatabaseAsync('usuarios.db');
  }

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    );
  `);

  return db;
}
