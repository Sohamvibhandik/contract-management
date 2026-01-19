const express = require("express");
const router = express.Router();
const db = require("../db");
const { canTransition } = require("../utils/lifecycle");

// Create contract
router.post("/", (req, res) => {
  const { name, blueprintId, fields } = req.body;

  if (!name || !blueprintId || !fields) {
    return res.status(400).json({ error: "Invalid input" });
  }

  db.run(
    `INSERT INTO contracts (name, blueprintId, fields, status, createdAt)
     VALUES (?, ?, ?, ?, ?)`,
    [
      name,
      blueprintId,
      JSON.stringify(fields),
      "CREATED",
      new Date().toISOString()
    ],
    function () {
      res.json({ id: this.lastID });
    }
  );
});

// Get all contracts
router.get("/", (req, res) => {
  db.all("SELECT * FROM contracts", [], (err, rows) => {
    res.json(rows);
  });
});

// Change contract status
router.post("/:id/status", (req, res) => {
  const { nextStatus } = req.body;

  db.get(
    "SELECT status FROM contracts WHERE id = ?",
    [req.params.id],
    (err, row) => {
      if (!row) {
        return res.status(404).json({ error: "Contract not found" });
      }

      if (!canTransition(row.status, nextStatus)) {
        return res.status(400).json({ error: "Invalid transition" });
      }

      db.run(
        "UPDATE contracts SET status = ? WHERE id = ?",
        [nextStatus, req.params.id],
        () => res.json({ success: true })
      );
    }
  );
});

module.exports = router;
