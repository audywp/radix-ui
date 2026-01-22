import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

api.interceptors.request.use((config) => {
  const access_token = import.meta.env.VITE_READ_ACCESS_TOKEN;
  if (access_token) {
    config.headers.Authorization = `Bearer ${access_token}`;
    return config;
  }

  return config;
});
