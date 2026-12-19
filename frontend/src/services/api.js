import axios from 'axios';

// Change baseURL to point directly to the backend
const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const getCategories = () => api.get('/categories');
export const createCategory = (data) => api.post('/categories', data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

export const getExpenses = () => api.get('/expenses');
export const createExpense = (data) => api.post('/expenses', data);
export const deleteExpense = (id) => api.delete(`/expenses/${id}`);
export const getMonthlySummary = (month, year) => api.get(`/expenses/summary/${month}/${year}`);

export default api;