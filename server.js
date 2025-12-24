const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware - CORS configuration for local file access
app.use(
  cors({
    origin: "*", // Allow all origins (including file://)
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ==================== ROUTES ====================

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to RESTful API Web Service",
    version: "1.0.0",
    endpoints: {
      "GET /api/products": "Get all products",
      "GET /api/products/:id": "Get product by ID",
      "POST /api/products": "Create new product",
      "PUT /api/products/:id": "Update product by ID",
      "DELETE /api/products/:id": "Delete product by ID",
    },
  });
});

// ==================== READ (GET ALL) ====================
app.get("/api/products", (req, res) => {
  const sql = "SELECT * FROM products ORDER BY id DESC";

  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({
      message: "success",
      data: rows,
      count: rows.length,
    });
  });
});

// ==================== READ (GET BY ID) ====================
app.get("/api/products/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM products WHERE id = ?";

  db.get(sql, [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json({
      message: "success",
      data: row,
    });
  });
});

// ==================== CREATE ====================
app.post("/api/products", (req, res) => {
  const { name, description, price, stock, category } = req.body;

  // Validasi input
  if (!name || !price || stock === undefined) {
    res.status(400).json({ error: "Name, price, and stock are required" });
    return;
  }

  const sql =
    "INSERT INTO products (name, description, price, stock, category) VALUES (?, ?, ?, ?, ?)";
  const params = [
    name,
    description || "",
    price,
    stock,
    category || "Uncategorized",
  ];

  db.run(sql, params, function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({
      message: "Product created successfully",
      data: {
        id: this.lastID,
        name,
        description,
        price,
        stock,
        category,
      },
    });
  });
});

// ==================== UPDATE ====================
app.put("/api/products/:id", (req, res) => {
  const id = req.params.id;
  const { name, description, price, stock, category } = req.body;

  // Cek apakah product exists
  db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    // Update product
    const sql = `
      UPDATE products 
      SET name = ?, description = ?, price = ?, stock = ?, category = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    const params = [
      name || row.name,
      description !== undefined ? description : row.description,
      price || row.price,
      stock !== undefined ? stock : row.stock,
      category || row.category,
      id,
    ];

    db.run(sql, params, function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({
        message: "Product updated successfully",
        data: {
          id: parseInt(id),
          name: params[0],
          description: params[1],
          price: params[2],
          stock: params[3],
          category: params[4],
        },
      });
    });
  });
});

// ==================== DELETE ====================
app.delete("/api/products/:id", (req, res) => {
  const id = req.params.id;

  // Cek apakah product exists
  db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    // Delete product
    const sql = "DELETE FROM products WHERE id = ?";

    db.run(sql, [id], function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({
        message: "Product deleted successfully",
        data: row,
      });
    });
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(
    `API endpoints available at http://localhost:${PORT}/api/products`
  );
});

module.exports = app;
