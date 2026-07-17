import { Bell, Search, Plus, Settings, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

const Header = ({ title, onAddClick }) => {
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass bg-opacity-80 backdrop-blur-glass border-b border-white/8' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Title and Actions */}
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-white tracking-tight">{title}</h1>
            {onAddClick && (
              <button
                onClick={onAddClick}
                className="flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-button font-medium text-sm hover:shadow-glow hover:scale-105 transition-all duration-300"
              >
                <Plus className="w-4 h-4 mr-2" />
                Nuevo
              </button>
            )}
          </div>

          {/* Right side - Search and User Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                className="pl-10 pr-4 py-2.5 bg-secondary/50 border border-white/8 rounded-input text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 w-72 transition-all duration-300"
              />
            </div>

            {/* Notifications */}
            <button className="relative p-2.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300 group">
              <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>

            {/* Settings */}
            <button className="p-2.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300 group">
              <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* User Avatar */}
            <div className="flex items-center space-x-3 pl-4 border-l border-white/8">
              <div className="relative group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300 group-hover:scale-105">
                  {user?.nombre?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold text-white">{user?.nombre || 'Usuario'}</p>
                <p className="text-xs text-gray-400">Administrador</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
