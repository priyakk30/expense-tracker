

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

const API_URL = process.env.REACT_APP_API_URL;

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [showRegister, setShowRegister] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Login
  const handleLogin = async (credentials) => {
    try {
      console.log("Login details:", credentials);

      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);
    } catch (error) {
      alert("Login failed");
    }
  };

  // Register
  const handleRegister = async (userData) => {
    try {
      await axios.post(
        `${API_URL}/api/auth/register`,
        userData
      );

      alert("Registration successful!");

      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);

    } catch (error) {
      console.error("Registration error:", error);

      alert(
        error.response?.data?.message ||
        "Registration failed"
      );
    }
  };

  // Logout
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
      console.error("Fetch error:", error.response?.data || error.message);
      alert("Unable to fetch transactions");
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
      console.log("Adding transaction:", transaction);

      const newTransaction = await addTransaction(transaction);

      setTransactions((prev) => [
        ...prev,
        newTransaction
      ]);

      alert("Transaction added successfully!");

    } catch (error) {
      console.error(
        "Add transaction error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Unable to add transaction"
      );
    }
  };

  // Edit
  const handleEdit = (transaction) => {
    setEditingId(transaction.id);
  };

  // Update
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

      alert("Transaction updated successfully!");

    } catch (error) {
      console.error("Update error:", error.response?.data || error.message);
      alert("Unable to update transaction");
    }
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);

      setTransactions((prev) =>
        prev.filter((item) => item.id !== id)
      );

      alert("Transaction deleted successfully!");

    } catch (error) {
      console.error("Delete error:", error.response?.data || error.message);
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

  // Login / Register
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
