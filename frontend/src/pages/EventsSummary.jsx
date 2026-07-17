import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getEventsSummary } from '../services/registrationsService';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Calendar, MapPin, Users, TrendingUp, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const EventsSummary = () => {
  const { token } = useAuth();
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadSummary();
  }, [token]);

  const loadSummary = async () => {
    try {
      setLoading(true);
      const data = await getEventsSummary();
      setSummary(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar resumen de eventos');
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

  const getStatusColor = (status) => {
    return status === 'Completo' ? 'bg-red-900/30 text-red-400 border border-red-500' : 'bg-green-900/30 text-green-400 border border-green-500';
  };

  const getOccupancyColor = (percentage) => {
    if (percentage >= 90) return 'bg-red-600';
    if (percentage >= 70) return 'bg-yellow-600';
    return 'bg-green-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-400">Cargando resumen...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-blue-400" />
          Resumen de Ocupación
        </h1>
        <p className="text-gray-400 text-sm mt-1">Visualiza el estado de ocupación de los eventos</p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl flex items-center animate-slide-up">
          <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
          {error}
        </div>
      )}

      {summary.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6">
            <BarChart3 className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-400">No hay eventos registrados.</p>
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-3xl font-bold text-white">{summary.length}</span>
              </div>
              <p className="text-gray-400 text-sm font-medium">Total Eventos</p>
            </div>
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-600/20 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <span className="text-3xl font-bold text-white">
                  {summary.filter(e => e.estado === 'Disponible').length}
                </span>
              </div>
              <p className="text-gray-400 text-sm font-medium">Eventos Disponibles</p>
            </div>
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-red-600/20 flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-400" />
                </div>
                <span className="text-3xl font-bold text-white">
                  {summary.filter(e => e.estado === 'Completo').length}
                </span>
              </div>
              <p className="text-gray-400 text-sm font-medium">Eventos Completos</p>
            </div>
          </div>

          {/* Table */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/8">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Evento
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Fecha
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Lugar
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Capacidad
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Ocupados
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Disponibles
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Ocupación
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Estado
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8">
                  {summary.map((event, index) => (
                    <tr key={event.id} className="hover:bg-white/5 transition-colors group animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-white">{event.nombre}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-300 flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                          {formatDate(event.fecha)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-300 flex items-center">
                          <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                          {event.lugar}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="text-sm text-white font-semibold">{event.capacidad}</div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="text-sm text-white font-semibold">{event.cuposOcupados}</div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="text-sm text-white font-semibold">{event.cuposDisponibles}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="w-full bg-secondary rounded-full h-2.5 mr-3 overflow-hidden">
                            <div
                              className={`h-2.5 rounded-full bg-gradient-to-r ${getOccupancyColor(parseFloat(event.porcentajeOcupacion))} transition-all duration-500`}
                              style={{ width: `${event.porcentajeOcupacion}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-300">{event.porcentajeOcupacion}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1.5 text-xs font-semibold rounded-full ${getStatusColor(event.estado)}`}>
                          {event.estado}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default EventsSummary;
