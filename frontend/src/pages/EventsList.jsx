import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getEvents, deleteEvent } from '../services/eventsService';
import { useNavigate } from 'react-router-dom';

const EventsList = () => {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadEvents();
  }, [token]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await getEvents(token);
      setEvents(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar eventos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este evento?')) {
      return;
    }

    try {
      await deleteEvent(id, token);
      loadEvents();
    } catch (err) {
      setError('Error al eliminar evento');
      console.error(err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-gray-600">Cargando eventos...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Gestión de Eventos</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Volver al Inicio
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Lista de Eventos</h2>
          <button
            onClick={() => navigate('/events/new')}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Crear Nuevo Evento
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {events.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-600">
            No hay eventos disponibles. Crea el primero.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <div key={event._id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold mb-2">{event.nombre}</h3>
                <p className="text-gray-600 mb-2">
                  <strong>Fecha:</strong> {formatDate(event.fecha)}
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Lugar:</strong> {event.lugar}
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Capacidad:</strong> {event.capacidad} personas
                </p>
                {event.descripcion && (
                  <p className="text-gray-600 mb-4">
                    <strong>Descripción:</strong> {event.descripcion}
                  </p>
                )}
                <div className="flex space-x-2">
                  <button
                    onClick={() => navigate(`/events/${event._id}/edit`)}
                    className="flex-1 bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(event._id)}
                    className="flex-1 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsList;
