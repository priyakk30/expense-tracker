
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

if (!API_URL) {
  console.error("REACT_APP_API_URL is missing");
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

// Get transactions
export const getTransactions = async () => {
  const response = await api.get("/api/transactions");
  return response.data;
};

// Add transaction
export const addTransaction = async (transaction) => {
  const response = await api.post(
    "/api/transactions",
    transaction
  );

  return response.data.transaction;
};

// Update transaction
export const updateTransaction = async (id, transaction) => {
  const response = await api.put(
    `/api/transactions/${id}`,
    transaction
  );

  return response.data.transaction;
};

// Delete transaction
export const deleteTransaction = async (id) => {
  const response = await api.delete(
    `/api/transactions/${id}`
  );

  return response.data;
};
