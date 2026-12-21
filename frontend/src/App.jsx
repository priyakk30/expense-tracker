
import { useEffect, useState } from "react";
import "./App.css";

import Register from "./Register";
import Login from "./Login";

import TransactionForm from "./components/TransactionForm";
import EditTransaction from "./components/EditTransaction";

import { registerUser, loginUser } from "./services/authService";

import {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction
} from "./services/transactionService";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [showRegister, setShowRegister] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Save authentication
  const saveSession = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setToken(data.token);
    setUser(data.user);
  };

  // Login
  const handleLogin = async (credentials) => {
    try {
      const data = await loginUser(credentials);

      saveSession(data);

      alert("Login successful!");

    } catch (error) {
      console.error("Login error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to login"
      );
    }
  };

  // Register
  const handleRegister = async (userData) => {
    try {
      const data = await registerUser(userData);

      saveSession(data);

      alert("Account created successfully!");

    } catch (error) {
      console.error("Registration error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to create account"
      );
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
    setTransactions([]);
    setEditingId(null);
  };

  // Fetch transactions
  const fetchTransactions = async () => {
    try {
      setLoading(true);

      const data = await getTransactions();

      setTransactions(data);

    } catch (error) {
      console.error("Fetch error:", error);

      if (error.response?.status === 401) {
        handleLogout();
        alert("Your session expired. Please login again.");
      } else {
        alert("Unable to fetch transactions");
      }

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchTransactions();
    }
  }, [token]);

  // Add transaction
  const handleAdd = async (transaction) => {
    try {
      const newTransaction = await addTransaction(transaction);

      setTransactions((prev) => [
        newTransaction,
        ...prev
      ]);

      alert("Transaction added successfully!");

    } catch (error) {
      console.error("Add error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to add transaction"
      );
    }
  };

  // Edit transaction
  const handleEdit = (transaction) => {
    setEditingId(transaction._id || transaction.id);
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
          (item._id || item.id) === id
            ? updatedTransaction
            : item
        )
      );

      setEditingId(null);

      alert("Transaction updated successfully!");

    } catch (error) {
      console.error("Update error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to update transaction"
      );
    }
  };

  // Delete transaction
  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);

      setTransactions((prev) =>
        prev.filter((item) =>
          (item._id || item.id) !== id
        )
      );

      alert("Transaction deleted successfully!");

    } catch (error) {
      console.error("Delete error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to delete transaction"
      );
    }
  };

  // Calculate totals
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce(
      (total, item) => total + Number(item.amount),
      0
    );

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce(
      (total, item) => total + Number(item.amount),
      0
    );

  const balance = income - expenses;

  // Login / Register screen
  if (!token) {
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
        <div>
          <h1>Smart Expense Tracker</h1>
          {user && (
            <p className="para">Welcome, {user.name}!</p>
          )}
        </div>

        <button
          className="logout"
          onClick={handleLogout}
        >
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

           <h2 className="history-title">Transaction History</h2>

         {transactions.length === 0 ? (
  <p className="empty-history">
    No transactions yet.
  </p>
    ) : (
  <div className="transaction-list">
    {transactions.map((item) => {
      const id = item._id || item.id;
      const isIncome = item.type === "income";

      return (
        <div
          key={id}
          className={`transaction-item ${
            isIncome ? "income-item" : "expense-item"
          }`}
        >
          {editingId === id ? (
            <EditTransaction
              transaction={item}
              onUpdate={handleUpdate}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <>
              <div className="transaction-info">
                <div className="transaction-icon">
                  {isIncome ? "↗" : "↘"}
                </div>

                <div className="transaction-details">
                  <h3>{item.title}</h3>

                  <p className="transaction-category">
                    {item.category}
                  </p>

                  <p className="transaction-date">
                    {item.date}
                  </p>
                </div>
              </div>

              <div className="transaction-right">
                <h3
                  className={`transaction-amount ${
                    isIncome ? "income-amount" : "expense-amount"
                  }`}
                >
                  {isIncome ? "+" : "-"}₹
                  {Number(item.amount).toFixed(2)}
                </h3>

                <span
                  className={`transaction-type ${
                    isIncome ? "income-badge" : "expense-badge"
                  }`}
                >
                  {isIncome ? "Income" : "Expense"}
                </span>

                <div className="transaction-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      );
    })}
            
  </div>
  )};
  </div>
  )}
export default App;

