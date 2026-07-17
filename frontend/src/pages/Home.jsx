import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getEvents } from '../services/eventsService';
import { 
  Calendar, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  XCircle,
  ArrowRight,
  Activity,
  Clock,
  Sparkles,
  Zap
} from 'lucide-react';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    full: 0,
    totalCapacity: 0,
    occupied: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const events = await getEvents();
      const total = events.length;
      const available = events.filter(e => e.cuposDisponibles > 0).length;
      const full = events.filter(e => e.cuposDisponibles === 0).length;
      const totalCapacity = events.reduce((sum, e) => sum + e.capacidad, 0);
      const occupied = events.reduce((sum, e) => sum + (e.capacidad - e.cuposDisponibles), 0);

      setStats({ total, available, full, totalCapacity, occupied });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const occupancyPercentage = stats.totalCapacity > 0 
    ? Math.round((stats.occupied / stats.totalCapacity) * 100) 
    : 0;

  const quickActions = [
    {
      title: 'Gestión de Eventos',
      description: 'Administra y crea nuevos eventos',
      icon: Calendar,
      color: 'blue',
      path: '/events'
    },
    {
      title: 'Mis Inscripciones',
      description: 'Gestiona tus inscripciones',
      icon: Users,
      color: 'green',
      path: '/registrations'
    },
    {
      title: 'Resumen de Ocupación',
      description: 'Visualiza estadísticas',
      icon: TrendingUp,
      color: 'purple',
      path: '/summary'
    },
    {
      title: 'Eventos Disponibles',
      description: 'Consulta cupos disponibles',
      icon: CheckCircle,
      color: 'emerald',
      path: '/available-events'
    },
    {
      title: 'Eventos Completos',
      description: 'Eventos sin cupos',
      icon: XCircle,
      color: 'red',
      path: '/full-events'
    }
  ];

  const colorClasses = {
    blue: 'from-blue-600/20 to-blue-500/10 border-blue-500/30',
    green: 'from-green-600/20 to-green-500/10 border-green-500/30',
    purple: 'from-purple-600/20 to-purple-500/10 border-purple-500/30',
    emerald: 'from-emerald-600/20 to-emerald-500/10 border-emerald-500/30',
    red: 'from-red-600/20 to-red-500/10 border-red-500/30'
  };

  const iconColors = {
    blue: 'text-blue-400',
    green: 'text-green-400',
    purple: 'text-purple-400',
    emerald: 'text-emerald-400',
    red: 'text-red-400'
  };

  const iconBgColors = {
    blue: 'bg-blue-600/20',
    green: 'bg-green-600/20',
    purple: 'bg-purple-600/20',
    emerald: 'bg-emerald-600/20',
    red: 'bg-red-600/20'
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="animate-slide-up">
          <div className="flex items-center space-x-4 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">
                Bienvenido, <span className="text-gradient">{user?.nombre || 'Usuario'}</span>
              </h1>
              <p className="text-gray-400 text-sm">
                Aquí tienes un resumen de tu sistema de gestión de eventos
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              icon: Calendar, 
              label: 'Total Eventos', 
              value: stats.total, 
              color: 'blue',
              delay: 0 
            },
            { 
              icon: CheckCircle, 
              label: 'Disponibles', 
              value: stats.available, 
              color: 'green',
              delay: 100 
            },
            { 
              icon: XCircle, 
              label: 'Completos', 
              value: stats.full, 
              color: 'red',
              delay: 200 
            },
            { 
              icon: Users, 
              label: 'Ocupación Total', 
              value: `${occupancyPercentage}%`, 
              color: 'purple',
              delay: 300 
            }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="card group animate-slide-up"
                style={{ animationDelay: `${stat.delay}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 rounded-xl ${iconBgColors[stat.color]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${iconColors[stat.color]}`} />
                  </div>
                  <span className="text-3xl font-bold text-white">
                    {loading ? (
                      <div className="w-12 h-8 skeleton"></div>
                    ) : (
                      stat.value
                    )}
                  </span>
                </div>
                <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Occupancy Progress */}
        <div className="card animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Ocupación General</h3>
              <p className="text-sm text-gray-400">
                {stats.occupied} de {stats.totalCapacity} cupos ocupados
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div className="relative">
            <div className="w-full bg-secondary rounded-full h-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 h-4 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-blue-500/30"
                style={{ width: `${occupancyPercentage}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>0%</span>
              <span className="text-blue-400 font-semibold">{occupancyPercentage}%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="animate-slide-up" style={{ animationDelay: '500ms' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center">
              <Zap className="w-5 h-5 mr-2 text-yellow-400" />
              Acciones Rápidas
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.path}
                  onClick={() => navigate(action.path)}
                  className={`card group bg-gradient-to-br ${colorClasses[action.color]} hover:shadow-glow transition-all duration-300 hover:-translate-y-1`}
                  style={{ animationDelay: `${600 + index * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${iconBgColors[action.color]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-6 h-6 ${iconColors[action.color]}`} />
                    </div>
                    <ArrowRight className={`w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity ${iconColors[action.color]}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{action.title}</h3>
                  <p className="text-sm text-gray-400">{action.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card animate-slide-up" style={{ animationDelay: '1100ms' }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white flex items-center">
              <Clock className="w-5 h-5 mr-2 text-gray-400" />
              Actividad Reciente
            </h3>
          </div>
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-400">No hay actividad reciente</p>
            <p className="text-gray-500 text-sm mt-2">Las acciones aparecerán aquí</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
