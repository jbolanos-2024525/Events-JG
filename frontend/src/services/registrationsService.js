import api from './api';

const API_URL = import.meta.env.VITE_REGISTRATIONS_SERVICE_URL || 'http://localhost:3003';

export const createRegistration = async (registrationData) => {
  const response = await api.post(`${API_URL}/registrations`, registrationData);
  return response.data;
};

export const deleteRegistration = async (id) => {
  const response = await api.delete(`${API_URL}/registrations/${id}`);
  return response.data;
};

export const getAvailableEvents = async () => {
  const response = await api.get(`${API_URL}/registrations/events/available`);
  return response.data;
};

export const getFullEvents = async () => {
  const response = await api.get(`${API_URL}/registrations/events/full`);
  return response.data;
};

export const getEventsSummary = async () => {
  const response = await api.get(`${API_URL}/registrations/events/summary`);
  return response.data;
};
