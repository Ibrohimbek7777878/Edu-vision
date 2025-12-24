import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Backend manzili
  headers: {
    'Content-Type': 'application/json',
  },
});

// Har bir so'rovdan oldin tokenni tekshirish (Interceptor)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token'); // Brauzer xotirasidan tokenni olamiz
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // Headerga qo'shamiz
  }
  return config;
});

export default api;