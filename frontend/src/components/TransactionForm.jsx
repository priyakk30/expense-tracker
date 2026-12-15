import { useState } from "react";

function TransactionForm({ onAdd }) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toISOString().slice(0, 10)
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || Number(formData.amount) <= 0) {
      alert("Enter a valid title and amount");
      return;
    }

    try {
      await onAdd({
        ...formData,
        amount: Number(formData.amount)
      });

      setFormData({
        title: "",
        amount: "",
        type: "expense",
        category: "Food",
        date: new Date().toISOString().slice(0, 10)
      });
    } catch (error) {
      alert("Unable to add transaction");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>

      <input
        type="text"
        name="title"
        placeholder="Transaction title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        min="0.01"
        step="0.01"
        value={formData.amount}
        onChange={handleChange}
        required
      />

      <select name="type" value={formData.type} onChange={handleChange}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
      >
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Salary">Salary</option>
        <option value="Other">Other</option>
      </select>

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Transaction</button>
    </form>
  );
}

export default TransactionForm;