
const express = require("express");
const cors = require("cors");

const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.log("Blocked CORS origin:", origin);
    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

let transactions = [];

app.get("/", (req, res) => {
  res.send("Smart Expense Tracker API is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy"
  });
});

// Get all transactions
app.get("/api/transactions", (req, res) => {
  res.json(transactions);
});

// Add transaction
app.post("/api/transactions", (req, res) => {
  const { title, amount, type, category, date } = req.body;

  if (!title || amount === undefined || !type || !category || !date) {
    return res.status(400).json({
      success: false,
      message: "Please provide all transaction details"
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

  res.status(201).json({
    success: true,
    transaction
  });
});

// Update transaction
app.put("/api/transactions/:id", (req, res) => {
  const { id } = req.params;

  const index = transactions.findIndex(
    item => item.id === id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Transaction not found"
    });
  }

  transactions[index] = {
    ...transactions[index],
    ...req.body,
    id
  };

  res.json({
    success: true,
    transaction: transactions[index]
  });
});

// Delete transaction
app.delete("/api/transactions/:id", (req, res) => {
  const { id } = req.params;

  const exists = transactions.some(
    item => item.id === id
  );

  if (!exists) {
    return res.status(404).json({
      success: false,
      message: "Transaction not found"
    });
  }

  transactions = transactions.filter(
    item => item.id !== id
  );

  res.json({
    success: true,
    message: "Transaction deleted successfully"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
