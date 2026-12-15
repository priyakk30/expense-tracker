const express = require("express");
const cors = require("cors");


const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL
}));
app.use(express.json());

const transactionRoutes = require("./routes/transactionRoutes");
app.use("/api/transactions", transactionRoutes);

// Temporary database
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
  const transaction = {
    id: Date.now().toString(),
    ...req.body
  };

  transactions.push(transaction);

  res.status(201).json({
    success: true,
    transaction
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});