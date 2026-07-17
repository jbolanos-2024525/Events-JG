import api from './api';

const API_URL = import.meta.env.VITE_EVENTS_SERVICE_URL || 'http://localhost:3002';

export const getEvents = async () => {
  const response = await api.get(`${API_URL}/events`);
  return response.data;
};

export const getEventById = async (id) => {
  const response = await api.get(`${API_URL}/events/${id}`);
  return response.data;
};

export const createEvent = async (eventData) => {
  const response = await api.post(`${API_URL}/events`, eventData);
  return response.data;
};

export const updateEvent = async (id, eventData) => {
  const response = await api.put(`${API_URL}/events/${id}`, eventData);
  return response.data;
};

export const deleteEvent = async (id) => {
  const response = await api.delete(`${API_URL}/events/${id}`);
  return response.data;
};
