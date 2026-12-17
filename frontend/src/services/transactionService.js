

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 30000
});

// Attach authentication token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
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
