const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Buat koneksi ke database SQLite
const dbPath = path.join(__dirname, "database.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error connecting to database:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

// Buat tabel products jika belum ada
db.serialize(() => {
  db.run(
    `
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      stock INTEGER NOT NULL,
      category TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `,
    (err) => {
      if (err) {
        console.error("Error creating table:", err.message);
      } else {
        console.log("Products table ready");
      }
    }
  );

  // Insert sample data jika tabel masih kosong
  db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
    if (!err && row.count === 0) {
      const sampleProducts = [
        [
          "Laptop Gaming",
          "High performance gaming laptop",
          15000000,
          10,
          "Electronics",
        ],
        [
          "Mouse Wireless",
          "Ergonomic wireless mouse",
          250000,
          50,
          "Accessories",
        ],
        [
          "Mechanical Keyboard",
          "RGB mechanical keyboard",
          800000,
          25,
          "Accessories",
        ],
        ["Monitor 27 inch", "4K Ultra HD monitor", 3500000, 15, "Electronics"],
        ["Webcam HD", "1080p webcam for streaming", 500000, 30, "Electronics"],
      ];

      const stmt = db.prepare(
        "INSERT INTO products (name, description, price, stock, category) VALUES (?, ?, ?, ?, ?)"
      );
      sampleProducts.forEach((product) => {
        stmt.run(product);
      });
      stmt.finalize();
      console.log("Sample data inserted");
    }
  });
});

module.exports = db;
