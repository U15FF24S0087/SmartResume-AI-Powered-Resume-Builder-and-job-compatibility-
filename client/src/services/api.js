import axios from 'axios';

// Central axios instance for every API call.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach the JWT to every request automatically.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('smartresume_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If any request comes back 401 (missing/expired/invalid token),
// drop the stale credentials and send the user to login.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem('smartresume_token');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

// ----- Auth -----
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const fetchMe = () => api.get('/auth/me');
export const checkHealth = () => api.get('/health');

// ----- Dashboard -----
export const fetchStats = () => api.get('/dashboard/stats');
export const fetchRecentResumes = () => api.get('/dashboard/recent-resumes');
export const fetchRecentAnalyses = () => api.get('/dashboard/recent-analyses');
export const createResume = () => api.post('/dashboard/create-resume', {});

// ----- Resumes -----
export const fetchResume = (id) => api.get(`/resumes/${id}`);

export const getErrorMessage = (err) =>
  err?.response?.data?.message || 'Something went wrong. Please try again.';

export default api;
