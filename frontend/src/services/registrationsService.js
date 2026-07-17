import axios from 'axios';

const API_URL = import.meta.env.VITE_REGISTRATIONS_SERVICE_URL || 'http://localhost:3003';

export const createRegistration = async (registrationData, token) => {
  const response = await axios.post(`${API_URL}/registrations`, registrationData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const deleteRegistration = async (id, token) => {
  const response = await axios.delete(`${API_URL}/registrations/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getAvailableEvents = async (token) => {
  const response = await axios.get(`${API_URL}/registrations/events/available`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getFullEvents = async (token) => {
  const response = await axios.get(`${API_URL}/registrations/events/full`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getEventsSummary = async (token) => {
  const response = await axios.get(`${API_URL}/registrations/events/summary`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
