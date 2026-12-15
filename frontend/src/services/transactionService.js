import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/transactions`;

// Get all transactions
export const getTransactions = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Add transaction
export const addTransaction = async (transaction) => {
  const response = await axios.post(API_URL, transaction);
  return response.data;
};

// Update transaction
export const updateTransaction = async (id, transaction) => {
  const response = await axios.put(`${API_URL}/${id}`, transaction);
  return response.data;
};

// Delete transaction
export const deleteTransaction = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};