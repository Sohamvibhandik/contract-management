const express = require("express");
const router = express.Router();
const db = require("../db");

// Create blueprint
router.post("/", (req, res) => {
  const { name, fields } = req.body;

  if (!name || !fields) {
    return res.status(400).json({ error: "Name and fields required" });
  }

  db.run(
    "INSERT INTO blueprints (name, fields, createdAt) VALUES (?, ?, ?)",
    [name, JSON.stringify(fields), new Date().toISOString()],
    function () {
      res.json({ id: this.lastID });
    }
  );
});

// Get all blueprints
router.get("/", (req, res) => {
  db.all("SELECT * FROM blueprints", [], (err, rows) => {
    res.json(rows);
  });
});

module.exports = router;
