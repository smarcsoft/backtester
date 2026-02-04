import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  register: (username, password) =>
    api.post('/auth/register', { username, password }),
  login: (username, password) =>
    api.post('/auth/login', { username, password }),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  },
};

export const themes = {
  getAll: () => api.get('/themes'),
  getStats: () => api.get('/themes/stats'),
  getSecurities: (params) => {
    const queryParams = new URLSearchParams();
    if (params.industry) queryParams.append('industry', params.industry);
    if (params.supersector) queryParams.append('supersector', params.supersector);
    if (params.sector) queryParams.append('sector', params.sector);
    if (params.subsector) queryParams.append('subsector', params.subsector);
    return api.get(`/securities?${queryParams.toString()}`);
  },
};

export const portfolios = {
  getAll: () => api.get('/portfolios'),
  getOne: (id) => api.get(`/portfolios/${id}`),
  create: (data) => api.post('/portfolios', data),
  updateHoldings: (id, holdings) =>
    api.put(`/portfolios/${id}/holdings`, { holdings }),
  delete: (id) => api.delete(`/portfolios/${id}`),
  backtest: (id, timeHorizonMonths) =>
    api.post(`/backtest/${id}`, { timeHorizonMonths }),
};

export default api;
