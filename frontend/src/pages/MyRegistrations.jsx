import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAvailableEvents, createRegistration, deleteRegistration } from '../services/registrationsService';
import { getEvents } from '../services/eventsService';
import { useNavigate } from 'react-router-dom';

const MyRegistrations = () => {
  const { token, user } = useAuth();
  const [availableEvents, setAvailableEvents] = useState([]);
  const [myRegistrations, setMyRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, [token]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [available, allEvents] = await Promise.all([
        getAvailableEvents(token),
        getEvents(token)
      ]);
      
      setAvailableEvents(available);
      
      // Filtrar inscripciones del usuario actual
      // Nota: Como no tenemos un endpoint para obtener inscripciones por usuario,
      // mostramos todos los eventos y el usuario puede registrarse a los disponibles
      setMyRegistrations([]);
      
      setError(null);
    } catch (err) {
      setError('Error al cargar datos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (event) => {
    setSelectedEvent(event);
    setShowRegisterModal(true);
  };

  const confirmRegistration = async () => {
    try {
      await createRegistration({
        eventId: selectedEvent._id,
        usuarioNombre: user.nombre,
        usuarioCorreo: user.correo
      }, token);
      
      setShowRegisterModal(false);
      setSelectedEvent(null);
      loadData();
    } catch (err) {
      setError('Error al registrarse al evento');
      console.error(err);
    }
  };

  const handleCancelRegistration = async (registrationId) => {
    if (!window.confirm('¿Estás seguro de que deseas cancelar esta inscripción?')) {
      return;
    }

    try {
      await deleteRegistration(registrationId, token);
      loadData();
    } catch (err) {
      setError('Error al cancelar inscripción');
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
        <div className="text-gray-600">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Mis Inscripciones</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Volver al Inicio
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Eventos Disponibles */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Eventos Disponibles</h2>
            {availableEvents.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-600">
                No hay eventos con cupos disponibles en este momento.
              </div>
            ) : (
              <div className="space-y-4">
                {availableEvents.map((event) => (
                  <div key={event._id} className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold mb-2">{event.nombre}</h3>
                    <p className="text-gray-600 mb-2">
                      <strong>Fecha:</strong> {formatDate(event.fecha)}
                    </p>
                    <p className="text-gray-600 mb-2">
                      <strong>Lugar:</strong> {event.lugar}
                    </p>
                    <p className="text-gray-600 mb-4">
                      <strong>Cupos disponibles:</strong> {event.cuposDisponibles} de {event.capacidad}
                    </p>
                    <button
                      onClick={() => handleRegister(event)}
                      className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    >
                      Registrarse
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mis Inscripciones */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Mis Inscripciones</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600 mb-4">
                Nota: Para ver tus inscripciones específicas, necesitaríamos un endpoint 
                que filtre por usuario. Actualmente puedes ver los eventos disponibles 
                y registrarte a ellos.
              </p>
              {myRegistrations.length === 0 ? (
                <p className="text-gray-600 text-center">
                  No tienes inscripciones activas.
                </p>
              ) : (
                <div className="space-y-4">
                  {myRegistrations.map((reg) => (
                    <div key={reg._id} className="border-b pb-4">
                      <h3 className="font-bold">{reg.eventName}</h3>
                      <p className="text-gray-600">{reg.eventDate}</p>
                      <button
                        onClick={() => handleCancelRegistration(reg._id)}
                        className="mt-2 bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                      >
                        Cancelar Inscripción
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Registro */}
      {showRegisterModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Confirmar Registro</h3>
            <p className="text-gray-600 mb-4">
              ¿Estás seguro de que deseas registrarte al evento "{selectedEvent.nombre}"?
            </p>
            <div className="flex space-x-4">
              <button
                onClick={confirmRegistration}
                className="flex-1 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Confirmar
              </button>
              <button
                onClick={() => {
                  setShowRegisterModal(false);
                  setSelectedEvent(null);
                }}
                className="flex-1 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRegistrations;
