
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api/v1/",
  // baseURL: "https://a-ecommerce-server.onrender.com/api/v1/",
});

// Automatically attach the token to every request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // Retrieve token from localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
