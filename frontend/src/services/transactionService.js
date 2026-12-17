
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

console.log("Backend URL:", API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 30000
});

// Get transactions
export const getTransactions = async () => {
  try {
    const response = await api.get("/api/transactions");

    console.log("Fetched transactions:", response.data);

    return response.data;

  } catch (error) {
    console.error("Fetch error:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data
    });

    throw error;
  }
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
