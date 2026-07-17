import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAvailableEvents } from '../services/registrationsService';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, CheckCircle, Sparkles, ArrowRight, XCircle } from 'lucide-react';

const AvailableEvents = () => {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadAvailableEvents();
  }, [token]);

  const loadAvailableEvents = async () => {
    try {
      setLoading(true);
      const data = await getAvailableEvents();
      setEvents(data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar eventos disponibles');
      console.error(err);
    } finally {
      setLoading(false);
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
          <p className="text-gray-400">Cargando eventos disponibles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <CheckCircle className="w-8 h-8 text-green-400" />
          Eventos Disponibles
        </h1>
        <p className="text-gray-400 text-sm mt-1">Eventos con cupos disponibles</p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl flex items-center animate-slide-up">
          <XCircle className="w-5 h-5 mr-3 flex-shrink-0" />
          {error}
        </div>
      )}

      {events.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-400">No hay eventos con cupos disponibles en este momento.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => {
              const occupancyPercentage = ((event.capacidad - event.cuposDisponibles) / event.capacidad) * 100;
              return (
                <div key={event._id} className="card group hover:-translate-y-1 transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600/20 to-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Calendar className="w-6 h-6 text-green-400" />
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
                  <div className="mb-4">
                    <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
                      <div
                        className="h-2.5 rounded-full bg-gradient-to-r from-green-600 to-green-500 transition-all duration-500"
                        style={{ width: `${occupancyPercentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 text-right">{Math.round(occupancyPercentage)}% ocupado</p>
                  </div>
                  <button
                    onClick={() => navigate('/registrations')}
                    className="w-full btn-primary py-3 flex items-center justify-center gap-2 group"
                  >
                    Registrarse
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Summary Card */}
          <div className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-600/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Resumen</h3>
                  <p className="text-gray-400 text-sm">Total de eventos con cupos disponibles</p>
                </div>
              </div>
              <span className="text-3xl font-bold text-green-400">{events.length}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AvailableEvents;
