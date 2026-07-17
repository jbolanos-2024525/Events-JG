import axios from 'axios';

const api = axios.create({
  baseURL: '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          error.message = data?.message || 'Solicitud inválida';
          break;
        case 401:
          error.message = data?.message || 'No autorizado';
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          break;
        case 403:
          error.message = data?.message || 'Acceso prohibido';
          break;
        case 404:
          error.message = data?.message || 'Recurso no encontrado';
          break;
        case 409:
          error.message = data?.message || 'Conflicto con el recurso existente';
          break;
        case 500:
          error.message = data?.message || 'Error interno del servidor';
          break;
        default:
          error.message = data?.message || 'Error desconocido';
      }
    } else if (error.request) {
      // Request made but no response
      error.message = 'Error de conexión con el servidor';
    } else {
      // Error in request setup
      error.message = 'Error al procesar la solicitud';
    }
    
    return Promise.reject(error);
  }
);

export default api;
