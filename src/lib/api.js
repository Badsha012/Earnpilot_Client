import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000'
});

const localFallbackApi = axios.create({
  baseURL: 'http://localhost:5001'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('earnpilot-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const canRetryLocalApi =
      originalRequest &&
      !originalRequest._retriedLocalApi &&
      typeof window !== 'undefined' &&
      window.location.hostname === 'localhost' &&
      originalRequest.baseURL !== 'http://localhost:5001' &&
      (!error.response || error.response.status === 404);

    if (canRetryLocalApi) {
      originalRequest._retriedLocalApi = true;
      originalRequest.baseURL = 'http://localhost:5001';
      return localFallbackApi.request(originalRequest);
    }

    if (!error.response) {
      error.friendlyMessage = 'Server connection failed. Start the Express server and check server/.env MongoDB settings.';
    }
    return Promise.reject(error);
  }
);

export default api;
