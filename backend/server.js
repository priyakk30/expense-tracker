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
      callback(null, true);
    } else {
      console.log("Blocked by CORS:", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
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