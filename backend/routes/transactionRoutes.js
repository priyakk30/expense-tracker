const express = require("express");
const router = express.Router();

// Temporary transaction storage
let transactions = [];

// GET all transactions
router.get("/", (req, res) => {
  res.json(transactions);
});

// POST new transaction
router.post("/", (req, res) => {
  const { title, amount, type, category, date } = req.body;

  if (!title || !amount || !type || !category || !date) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  if (!["income", "expense"].includes(type)) {
    return res.status(400).json({
      message: "Invalid transaction type"
    });
  }

  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
    return res.status(400).json({
      message: "Amount must be greater than zero"
    });
  }

  const transaction = {
    id: Date.now().toString(),
    title,
    amount: Number(amount),
    type,
    category,
    date
  };

  transactions.push(transaction);

  res.status(201).json(transaction);
});

// UPDATE transaction
router.put("/:id", (req, res) => {
  const { id } = req.params;

  const index = transactions.findIndex(
    (item) => item.id === id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Transaction not found"
    });
  }

  const { title, amount, type, category, date } = req.body;

  if (
    !title ||
    !category ||
    !date ||
    !Number.isFinite(Number(amount)) ||
    Number(amount) <= 0 ||
    !["income", "expense"].includes(type)
  ) {
    return res.status(400).json({
      message: "Invalid transaction details"
    });
  }

  transactions[index] = {
    id,
    title,
    amount: Number(amount),
    type,
    category,
    date
  };

  res.json(transactions[index]);
});

// DELETE transaction
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const initialLength = transactions.length;

  transactions = transactions.filter(
    (item) => item.id !== id
  );

  if (transactions.length === initialLength) {
    return res.status(404).json({
      message: "Transaction not found"
    });
  }

  res.json({
    message: "Transaction deleted successfully"
  });
});

module.exports = router;