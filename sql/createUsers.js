import { getDBConnection } from "../db/db.js";

export const createUsers = async () => {
  const db = await getDBConnection();

  await db.exec(`
            CREATE TABLE users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE NOT NULL,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
      `);

  console.log("table created");

  await db.close();
};

createUsers();
