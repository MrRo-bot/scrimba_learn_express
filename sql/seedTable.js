import { vinyl } from "../data.js";
import { getDBConnection } from "../db/db.js";

export const seedTable = async () => {
  const db = await getDBConnection();

  try {
    await db.exec("BEGIN TRANSACTION");

    vinyl.map(({ title, artist, price, image, year, genre, stock }) =>
      db.run(
        `INSERT INTO products (title, artist, price, image, year, genre, stock) VALUES (?,?,?,?,?,?,?)`,
        [title, artist, price, image, year, genre, stock],
      ),
    );

    await db.exec("COMMIT");
    console.log("All records inserted successfully.");
  } catch (err) {
    await db.exec("ROLLBACK");
    console.error("Error inserting data:", err.message);
  } finally {
    await db.close();
    console.log("Database connection closed.");
  }
};

seedTable();
