import api from './api';

const API_URL = import.meta.env.VITE_AUTH_SERVICE_URL || 'http://localhost:3001';

export const register = async (nombre, correo, contraseña) => {
  const response = await api.post(`${API_URL}/auth/register`, {
    nombre,
    correo,
    contraseña
  });
  return response.data;
};

export const login = async (correo, contraseña) => {
  const response = await api.post(`${API_URL}/auth/login`, {
    correo,
    contraseña
  });
  return response.data;
};
