import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAvailableEvents, createRegistration, deleteRegistration } from '../services/registrationsService';
import { getEvents } from '../services/eventsService';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, CheckCircle, XCircle, AlertCircle, Sparkles, UserCheck, X, ArrowRight } from 'lucide-react';

const MyRegistrations = () => {
  const { token, user } = useAuth();
  const [availableEvents, setAvailableEvents] = useState([]);
  const [myRegistrations, setMyRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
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
        getAvailableEvents(),
        getEvents()
      ]);
      
      setAvailableEvents(available);
      
      // Filtrar inscripciones del usuario actual
      // Nota: Como no tenemos un endpoint para obtener inscripciones por usuario,
      // mostramos todos los eventos y el usuario puede registrarse a los disponibles
      setMyRegistrations([]);
      
      setError(null);
      setSuccess(null);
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
      });
      
      setSuccess('Inscripción realizada exitosamente');
      setShowRegisterModal(false);
      setSelectedEvent(null);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrarse al evento');
      console.error(err);
    }
  };

  const handleCancelRegistration = async (registrationId) => {
    if (!window.confirm('¿Estás seguro de que deseas cancelar esta inscripción?')) {
      return;
    }

    try {
      await deleteRegistration(registrationId);
      setSuccess('Inscripción cancelada exitosamente');
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cancelar inscripción');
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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-400">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <UserCheck className="w-8 h-8 text-blue-400" />
          Mis Inscripciones
        </h1>
        <p className="text-gray-400 text-sm mt-1">Gestiona tus inscripciones a eventos</p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl flex items-center animate-slide-up">
          <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-xl flex items-center animate-slide-up">
          <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Eventos Disponibles */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            Eventos Disponibles
          </h2>
          {availableEvents.length === 0 ? (
            <div className="card p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-400">No hay eventos con cupos disponibles en este momento.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {availableEvents.map((event, index) => (
                <div key={event._id} className="card group hover:-translate-y-1 transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Calendar className="w-6 h-6 text-blue-400" />
                    </div>
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-500/10 text-green-400 border border-green-500/30">
                      Disponible
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-white">{event.nombre}</h3>
                  <div className="space-y-2 mb-4">
                    <p className="text-gray-400 text-sm flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                      {formatDate(event.fecha)}
                    </p>
                    <p className="text-gray-400 text-sm flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                      {event.lugar}
                    </p>
                    <p className="text-gray-400 text-sm flex items-center">
                      <Users className="w-4 h-4 mr-2 text-gray-500" />
                      {event.cuposDisponibles} de {event.capacidad} cupos
                    </p>
                  </div>
                  <button
                    onClick={() => handleRegister(event)}
                    className="w-full btn-primary py-3 flex items-center justify-center gap-2 group"
                  >
                    Registrarse
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mis Inscripciones */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-green-400" />
            Mis Inscripciones
          </h2>
          <div className="card">
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-4">
              <p className="text-blue-400 text-sm">
                <strong className="text-blue-300">Nota:</strong> Para ver tus inscripciones específicas, necesitaríamos un endpoint que filtre por usuario. Actualmente puedes ver los eventos disponibles y registrarte a ellos.
              </p>
            </div>
            {myRegistrations.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-400">No tienes inscripciones activas.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {myRegistrations.map((reg) => (
                  <div key={reg._id} className="border-b border-white/8 pb-4">
                    <h3 className="font-bold text-white">{reg.eventName}</h3>
                    <p className="text-gray-400">{reg.eventDate}</p>
                    <button
                      onClick={() => handleCancelRegistration(reg._id)}
                      className="mt-2 btn-secondary py-2 px-4 text-sm"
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

      {/* Modal de Registro */}
      {showRegisterModal && selectedEvent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="card max-w-md w-full mx-4 animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Confirmar Registro</h3>
              <button
                onClick={() => {
                  setShowRegisterModal(false);
                  setSelectedEvent(null);
                }}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
              <p className="text-gray-300">
                ¿Estás seguro de que deseas registrarte al evento <span className="text-white font-semibold">"{selectedEvent.nombre}"</span>?
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={confirmRegistration}
                className="flex-1 btn-primary py-3 flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Confirmar
              </button>
              <button
                onClick={() => {
                  setShowRegisterModal(false);
                  setSelectedEvent(null);
                }}
                className="flex-1 btn-secondary py-3 flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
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
