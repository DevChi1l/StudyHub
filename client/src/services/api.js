import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// ── Request interceptor: attach JWT token to every request ──
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Response interceptor: catch 401 and redirect to login ──
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Only reload if not already on login-related path
      if (!window.__isLoggingOut) {
        window.__isLoggingOut = true;
        window.location.reload();
        setTimeout(() => { window.__isLoggingOut = false; }, 1000);
      }
    }
    return Promise.reject(error);
  }
);

// ── Auth API ──
export const registerUser = (name, email, password) =>
  API.post('/auth/register', { name, email, password });

export const loginUser = (email, password) =>
  API.post('/auth/login', { email, password });

export const getMe = () => API.get('/auth/me');

// ── Task API ──
export const getTasks = () => API.get('/tasks');
export const createTask = (title) => API.post('/tasks', { title });
export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

// ── Note API ──
export const getNotes = () => API.get('/notes');
export const createNote = (content) => API.post('/notes', { content });
export const updateNote = (id, data) => API.put(`/notes/${id}`, data);
export const deleteNote = (id) => API.delete(`/notes/${id}`);

// ── Quote API ──
export const getQuote = () => API.get('/quotes');

export default API;
