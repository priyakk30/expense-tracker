
import { useEffect, useState } from "react";
import "./App.css";
import Register from "./Register";
import Login from "./Login";
import axios from "axios";
import TransactionForm from "./components/TransactionForm";
import EditTransaction from "./components/EditTransaction";

import {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction
} from "./services/transactionService";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [showRegister, setShowRegister] = useState(false);

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Login function
  const handleLogin = async (credentials) => {
    try {
      // Replace this with your backend login API.
      console.log("Login details:", credentials);

      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);

    } catch (error) {
      alert("Login failed");
    }
  };

  const handleRegister = async (userData) => {
  try {
    // Connect to Node.js registration API
    const response = await axios.post(
      "http://localhost:5000/api/auth/register",
      userData,
      { withCredentials: true }
    );

    alert("Registration successful!");

    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);

  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Registration failed"
    );
  }
};
  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setTransactions([]);
  };

  // Fetch transactions
  const fetchTransactions = async () => {
    try {
      setLoading(true);

      const data = await getTransactions();
      setTransactions(data);

    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchTransactions();
    }
  }, [isLoggedIn]);

  // Add transaction
  const handleAdd = async (transaction) => {
    try {
      const newTransaction = await addTransaction(transaction);

      setTransactions((prev) => [...prev, newTransaction]);
    } catch (error) {
      alert("Unable to add transaction");
    }
  };

  // Edit transaction
  const handleEdit = (transaction) => {
    setEditingId(transaction.id);
  };

  // Update transaction
  const handleUpdate = async (id, updatedData) => {
    try {
      const updatedTransaction = await updateTransaction(
        id,
        updatedData
      );

      setTransactions((prev) =>
        prev.map((item) =>
          item.id === id ? updatedTransaction : item
        )
      );

      setEditingId(null);

    } catch (error) {
      alert("Unable to update transaction");
    }
  };

  // Delete transaction
  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);

      setTransactions((prev) =>
        prev.filter((item) => item.id !== id)
      );

    } catch (error) {
      alert("Unable to delete transaction");
    }
  };

  // Calculate totals
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const balance = income - expenses;

  // Show Login or Register
  if (!isLoggedIn) {
    return showRegister ? (
    <Register
      onRegister={handleRegister}
      onShowLogin={() => setShowRegister(false)}
    />
  ) : (
      <Login
        onLogin={handleLogin}
        onShowingRegister={() => setShowRegister(true)}
      />
    );
  }

  // Expense Tracker Dashboard
  if (loading) {
    return <p>Loading transactions...</p>;
  }

  return (
    <div className="dashboard">
      <header>
        <h1>Smart Expense Tracker</h1>

        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className="summary">
        <h3>Total Income: ₹{income.toFixed(2)}</h3>
        <h3>Total Expenses: ₹{expenses.toFixed(2)}</h3>
        <h3>Balance: ₹{balance.toFixed(2)}</h3>
      </section>

      <TransactionForm onAdd={handleAdd} />

      <h2>Transaction History</h2>

      {transactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        transactions.map((item) => (
          <div key={item.id} className="transaction-item">

            {editingId === item.id ? (
              <EditTransaction
                transaction={item}
                onUpdate={handleUpdate}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <>
                <h3>{item.title}</h3>
                <p>₹{item.amount}</p>
                <p>{item.type} - {item.category}</p>
                <p>{item.date}</p>

                <button onClick={() => handleEdit(item)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </>
            )}

          </div>
        ))
      )}
    </div>
  );
}

export default App;
