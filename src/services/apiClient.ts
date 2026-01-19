import axios from 'axios';
import { store } from '../app/store';

// ✅ Point to backend port
export const apiClient = axios.create({
  baseURL: 'http://localhost:8080', 
});

apiClient.interceptors.request.use((config) => {
  const state = store.getState();
  const token = state.auth.token;
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});
