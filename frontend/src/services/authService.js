
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const authAPI = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 30000
});

// Register
export const registerUser = async (userData) => {
  const response = await authAPI.post(
    "/api/auth/register",
    userData
  );

  return response.data;
};

// Login
export const loginUser = async (credentials) => {
  const response = await authAPI.post(
    "/api/auth/login",
    credentials
  );

  return response.data;
};
