import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api',
  timeout: 15000,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Only auto-redirect on 401 when there's an existing session (not during login)
    if (err.response?.status === 401) {
      const hasToken = !!localStorage.getItem('sms_token');
      const isLoginRequest = err.config?.url?.includes('/auth/login');
      if (hasToken && !isLoginRequest) {
        localStorage.removeItem('sms_token');
        localStorage.removeItem('sms_user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;
