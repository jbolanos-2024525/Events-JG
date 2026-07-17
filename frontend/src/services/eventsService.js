import axios from 'axios';

const API_URL = import.meta.env.VITE_EVENTS_SERVICE_URL || 'http://localhost:3002';

export const getEvents = async (token) => {
  const response = await axios.get(`${API_URL}/events`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getEventById = async (id, token) => {
  const response = await axios.get(`${API_URL}/events/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const createEvent = async (eventData, token) => {
  const response = await axios.post(`${API_URL}/events`, eventData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const updateEvent = async (id, eventData, token) => {
  const response = await axios.put(`${API_URL}/events/${id}`, eventData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const deleteEvent = async (id, token) => {
  const response = await axios.delete(`${API_URL}/events/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
