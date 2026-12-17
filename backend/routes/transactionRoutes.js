
const express = require("express");

const Transaction = require("../models/Transaction");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// GET all transactions belonging to logged-in user
router.get("/", async (req, res) => {
  try {
    const transactions = await Transaction.find({
      user: req.userId
    }).sort({ createdAt: -1 });

    res.json(transactions);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch transactions"
    });
  }
});

// ADD transaction
router.post("/", async (req, res) => {
  try {
    const { title, amount, type, category, date } = req.body;

    if (
      !title ||
      amount === undefined ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ||
      !["income", "expense"].includes(type) ||
      !category ||
      !date
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid transaction details"
      });
    }

    const transaction = await Transaction.create({
      user: req.userId,
      title,
      amount: Number(amount),
      type,
      category,
      date
    });

    res.status(201).json({
      success: true,
      transaction
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to add transaction"
    });
  }
});

// UPDATE transaction
router.put("/:id", async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "amount",
      "type",
      "category",
      "date"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (
      updates.amount !== undefined &&
      (!Number.isFinite(Number(updates.amount)) ||
        Number(updates.amount) <= 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount"
      });
    }

    if (
      updates.type !== undefined &&
      !["income", "expense"].includes(updates.type)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction type"
      });
    }

    if (updates.amount !== undefined) {
      updates.amount = Number(updates.amount);
    }

    const transaction = await Transaction.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found"
      });
    }

    res.json({
      success: true,
      transaction
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to update transaction"
    });
  }
});

// DELETE transaction
router.delete("/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found"
      });
    }

    res.json({
      success: true,
      message: "Transaction deleted successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to delete transaction"
    });
  }
});

module.exports = router;
