import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getEvents, deleteEvent } from '../services/eventsService';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, Edit, Trash2, Search, Filter, Plus, MoreVertical } from 'lucide-react';

const EventsList = () => {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    loadEvents();
  }, [token]);

  useEffect(() => {
    filterEvents();
  }, [events, searchTerm, statusFilter]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await getEvents();
      setEvents(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar eventos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = [...events];

    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.lugar.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter === 'available') {
      filtered = filtered.filter(event => event.cuposDisponibles > 0);
    } else if (statusFilter === 'full') {
      filtered = filtered.filter(event => event.cuposDisponibles === 0);
    }

    setFilteredEvents(filtered);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este evento?')) {
      return;
    }

    try {
      await deleteEvent(id);
      loadEvents();
    } catch (err) {
      setError('Error al eliminar evento');
      console.error(err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getOccupancyPercentage = (event) => {
    return ((event.capacidad - event.cuposDisponibles) / event.capacidad) * 100;
  };

  const getOccupancyColor = (percentage) => {
    if (percentage >= 90) return 'from-red-600 to-red-500';
    if (percentage >= 70) return 'from-yellow-600 to-yellow-500';
    return 'from-green-600 to-green-500';
  };

  const getStatusBadge = (event) => {
    if (event.cuposDisponibles === 0) {
      return (
        <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-red-500/10 text-red-400 border border-red-500/30">
          Completo
        </span>
      );
    }
    return (
      <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-green-500/10 text-green-400 border border-green-500/30">
        Disponible
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-400">Cargando eventos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Eventos</h1>
          <p className="text-gray-400 text-sm mt-1">Gestiona todos tus eventos</p>
        </div>
        <button
          onClick={() => navigate('/events/new')}
          className="btn-primary px-6 py-3 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Nuevo Evento
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar eventos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-12 pr-4 py-3 bg-secondary/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input pl-12 pr-10 py-3 bg-secondary/50 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 appearance-none cursor-pointer"
            >
              <option value="all">Todos los estados</option>
              <option value="available">Disponibles</option>
              <option value="full">Completos</option>
            </select>
            <MoreVertical className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl flex items-center animate-slide-up">
          <span className="mr-2">⚠️</span>
          {error}
        </div>
      )}

      {filteredEvents.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-400 text-lg mb-2">
            {searchTerm || statusFilter !== 'all' ? 'No se encontraron eventos' : 'No hay eventos registrados'}
          </p>
          {!searchTerm && statusFilter === 'all' && (
            <button
              onClick={() => navigate('/events/new')}
              className="mt-4 btn-primary px-6 py-3"
            >
              Crear primer evento
            </button>
          )}
        </div>
      ) : (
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
                    Ubicación
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Capacidad
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Ocupación
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {filteredEvents.map((event, index) => (
                  <tr 
                    key={event._id} 
                    className="hover:bg-white/5 transition-colors group animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-blue-500/10 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                          <Calendar className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">{event.nombre}</div>
                          <div className="text-xs text-gray-500">ID: {event._id.slice(-6)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-300">{formatDate(event.fecha)}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-sm text-gray-300">
                        <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                        {event.lugar}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center text-sm text-gray-300">
                        <Users className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="font-semibold">{event.cuposDisponibles}</span>
                        <span className="text-gray-500 mx-1">/</span>
                        <span className="text-gray-500">{event.capacidad}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-full bg-secondary rounded-full h-2 mr-3 overflow-hidden">
                          <div
                            className={`h-2 rounded-full bg-gradient-to-r ${getOccupancyColor(getOccupancyPercentage(event))} transition-all duration-500`}
                            style={{ width: `${getOccupancyPercentage(event)}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-300">{Math.round(getOccupancyPercentage(event))}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {getStatusBadge(event)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => navigate(`/events/${event._id}/edit`)}
                          className="p-2.5 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all duration-300 group-hover:scale-110"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(event._id)}
                          className="p-2.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-300 group-hover:scale-110"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsList;
