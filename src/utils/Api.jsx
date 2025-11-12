// src/utils/api.js
import axios from 'axios';
import { Base_url } from './Baseurl';  // e.g. "https://your-ngrok-url.ngrok.io"

const api = axios.create({
  baseURL: `${Base_url}/api`,
  withCredentials: true,        // include cookies if your server sets them
});

// Automatically attach Bearer <token> from localStorage on every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, error => Promise.reject(error));

export default api;
