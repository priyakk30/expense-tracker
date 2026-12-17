
import { useState } from "react";

function EditTransaction({ transaction, onUpdate, onCancel }) {
  const [formData, setFormData] = useState({
    title: transaction.title || "",
    amount: transaction.amount || "",
    type: transaction.type || "expense",
    category: transaction.category || "Other",
    date: transaction.date
      ? transaction.date.substring(0, 10)
      : ""
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const transactionId = transaction._id || transaction.id;

    if (!transactionId) {
      alert("Transaction ID not found");
      return;
    }

    if (
      !formData.title.trim() ||
      !Number.isFinite(Number(formData.amount)) ||
      Number(formData.amount) <= 0 ||
      !formData.category ||
      !formData.date
    ) {
      alert("Enter valid transaction details");
      return;
    }

    try {
      setSaving(true);

      await onUpdate(transactionId, {
        ...formData,
        title: formData.title.trim(),
        amount: Number(formData.amount)
      });

    } catch (error) {
      console.error("Edit transaction error:", error);
      alert("Unable to update transaction");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Edit Transaction</h3>

      <input
        name="title"
        type="text"
        placeholder="Transaction title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        name="amount"
        type="number"
        min="0.01"
        step="0.01"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
        required
      />

      <select
        name="type"
        value={formData.type}
        onChange={handleChange}
        required
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        required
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

      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Save Changes"}
      </button>

      <button
        type="button"
        onClick={onCancel}
        disabled={saving}
      >
        Cancel
      </button>
    </form>
  );
}

export default EditTransaction;
