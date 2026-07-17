import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  ClipboardList,
  BarChart3,
  LogOut,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/events', icon: Calendar, label: 'Eventos' },
    { path: '/registrations', icon: Users, label: 'Inscripciones' },
    { path: '/summary', icon: BarChart3, label: 'Resumen' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-72 bg-card/50 backdrop-blur-glass min-h-screen flex flex-col border-r border-white/8">
      {/* Logo */}
      <div className="p-6 border-b border-white/8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Events<span className="text-gradient">JG</span></h1>
            <p className="text-xs text-gray-400 mt-0.5">Sistema de Gestión</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="mb-6">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">Menú Principal</p>
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`group flex items-center px-4 py-3 rounded-xl transition-all duration-300 relative ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-blue-600/20 to-blue-500/10 text-white border border-blue-500/30'
                        : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
                    }`}
                  >
                    {isActive(item.path) && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-600 to-blue-400 rounded-r-full"></div>
                    )}
                    <Icon className={`w-5 h-5 mr-3 ${isActive(item.path) ? 'text-blue-400' : 'group-hover:text-blue-400 transition-colors'}`} />
                    <span className="font-medium text-sm">{item.label}</span>
                    {isActive(item.path) && (
                      <ChevronRight className="w-4 h-4 ml-auto text-blue-400" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mb-6">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">Eventos</p>
          <ul className="space-y-1">
            <li>
              <Link
                to="/available-events"
                className={`group flex items-center px-4 py-3 rounded-xl transition-all duration-300 relative ${
                  isActive('/available-events')
                    ? 'bg-gradient-to-r from-green-600/20 to-green-500/10 text-white border border-green-500/30'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
                }`}
              >
                {isActive('/available-events') && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-green-600 to-green-400 rounded-r-full"></div>
                )}
                <Calendar className={`w-5 h-5 mr-3 ${isActive('/available-events') ? 'text-green-400' : 'group-hover:text-green-400 transition-colors'}`} />
                <span className="font-medium text-sm">Disponibles</span>
                {isActive('/available-events') && (
                  <ChevronRight className="w-4 h-4 ml-auto text-green-400" />
                )}
              </Link>
            </li>
            <li>
              <Link
                to="/full-events"
                className={`group flex items-center px-4 py-3 rounded-xl transition-all duration-300 relative ${
                  isActive('/full-events')
                    ? 'bg-gradient-to-r from-red-600/20 to-red-500/10 text-white border border-red-500/30'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
                }`}
              >
                {isActive('/full-events') && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-red-600 to-red-400 rounded-r-full"></div>
                )}
                <ClipboardList className={`w-5 h-5 mr-3 ${isActive('/full-events') ? 'text-red-400' : 'group-hover:text-red-400 transition-colors'}`} />
                <span className="font-medium text-sm">Completos</span>
                {isActive('/full-events') && (
                  <ChevronRight className="w-4 h-4 ml-auto text-red-400" />
                )}
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-white/8 bg-white/[0.02]">
        <div className="flex items-center mb-4 p-3 rounded-xl bg-white/5 border border-white/8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/20">
            {user?.nombre?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="ml-3 flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{user?.nombre || 'Usuario'}</p>
            <p className="text-xs text-gray-400 truncate">{user?.correo || ''}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center px-4 py-2.5 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 group"
        >
          <LogOut className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-300" />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
