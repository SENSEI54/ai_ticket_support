import axios from 'axios';
import { getDeviceToken } from '../utils/deviceToken';

const API = axios.create({
  baseURL: '/api'
});

API.interceptors.request.use((config) => {
  const token = getDeviceToken();
  if (token) {
    config.headers['x-device-token'] = token;
  }
  return config;
});

export const TicketAPI = {
  createTicket: (data) => API.post('/tickets', data),
  getTickets: (params) => API.get('/tickets', { params }),
  getMetrics: () => API.get('/tickets/metrics'),
  getTicketById: (id) => API.get(`/tickets/${id}`),
  addMessage: (id, content, sender) => API.post(`/tickets/${id}/messages`, { content, sender }),
  updateStatus: (id, status) => API.patch(`/tickets/${id}/status`, { status })
};
