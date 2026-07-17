import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getEventById, createEvent, updateEvent } from '../services/eventsService';
import { useNavigate, useParams } from 'react-router-dom';
import { Calendar, MapPin, Users, FileText, ArrowLeft, Save, X, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';

const EventForm = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    nombre: '',
    fecha: '',
    lugar: '',
    capacidad: '',
    descripcion: ''
  });
  const [loading, setLoading] = useState(isEditing);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEditing) {
      loadEvent();
    }
  }, [id, token]);

  const loadEvent = async () => {
    try {
      const data = await getEventById(id);
      setFormData({
        nombre: data.nombre,
        fecha: data.fecha ? data.fecha.split('T')[0] : '',
        lugar: data.lugar,
        capacidad: data.capacidad,
        descripcion: data.descripcion || ''
      });
    } catch (err) {
      setError('Error al cargar evento');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validaciones en cliente
    if (formData.nombre.trim().length < 3) {
      setError('El nombre debe tener al menos 3 caracteres');
      return;
    }

    if (formData.nombre.trim().length > 100) {
      setError('El nombre no puede exceder 100 caracteres');
      return;
    }

    if (formData.lugar.trim().length < 3) {
      setError('El lugar debe tener al menos 3 caracteres');
      return;
    }

    if (formData.lugar.trim().length > 100) {
      setError('El lugar no puede exceder 100 caracteres');
      return;
    }

    const capacidad = parseInt(formData.capacidad);
    if (!Number.isInteger(capacidad) || capacidad < 1) {
      setError('La capacidad debe ser un número entero positivo');
      return;
    }

    if (capacidad > 10000) {
      setError('La capacidad no puede exceder 10000');
      return;
    }

    if (!formData.fecha) {
      setError('La fecha es requerida');
      return;
    }

    const eventDate = new Date(formData.fecha);
    if (isNaN(eventDate.getTime())) {
      setError('La fecha no es válida');
      return;
    }

    if (formData.descripcion && formData.descripcion.length > 500) {
      setError('La descripción no puede exceder 500 caracteres');
      return;
    }

    try {
      const eventData = {
        ...formData,
        capacidad: capacidad
      };

      if (isEditing) {
        await updateEvent(id, eventData);
      } else {
        await createEvent(eventData);
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/events');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar evento');
      console.error(err);
    }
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
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/events')}
          className="p-2.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        </button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            {isEditing ? 'Editar Evento' : 'Nuevo Evento'}
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {isEditing ? 'Actualiza la información del evento' : 'Completa el formulario para crear un nuevo evento'}
          </p>
        </div>
      </div>

      <div className="card max-w-3xl mx-auto">
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl mb-6 flex items-center animate-slide-up">
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-xl mb-6 flex items-center animate-slide-up">
            <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            {isEditing ? 'Evento actualizado exitosamente' : 'Evento creado exitosamente'}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-gray-300 font-semibold mb-2 flex items-center">
              <Sparkles className="w-4 h-4 mr-2 text-blue-400" />
              Nombre del Evento *
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              placeholder="Ej: Conferencia de Tecnología 2024"
              className="input px-4 py-3.5 bg-secondary/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-gray-300 font-semibold mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-blue-400" />
                Fecha *
              </label>
              <input
                type="date"
                name="fecha"
                value={formData.fecha}
                onChange={handleChange}
                required
                className="input px-4 py-3.5 bg-secondary/50 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-gray-300 font-semibold mb-2 flex items-center">
                <Users className="w-4 h-4 mr-2 text-blue-400" />
                Capacidad *
              </label>
              <input
                type="number"
                name="capacidad"
                value={formData.capacidad}
                onChange={handleChange}
                required
                min="1"
                placeholder="Ej: 100"
                className="input px-4 py-3.5 bg-secondary/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-gray-300 font-semibold mb-2 flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-blue-400" />
              Lugar *
            </label>
            <input
              type="text"
              name="lugar"
              value={formData.lugar}
              onChange={handleChange}
              required
              placeholder="Ej: Centro de Convenciones, Sala Principal"
              className="input px-4 py-3.5 bg-secondary/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-gray-300 font-semibold mb-2 flex items-center">
              <FileText className="w-4 h-4 mr-2 text-blue-400" />
              Descripción
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows="5"
              placeholder="Describe los detalles del evento..."
              className="input px-4 py-3.5 bg-secondary/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 resize-none"
            />
            <p className="text-xs text-gray-500 text-right">
              {formData.descripcion.length}/500 caracteres
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/8">
            <button
              type="submit"
              className="flex-1 btn-primary py-4 flex items-center justify-center gap-2 group"
            >
              <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {isEditing ? 'Actualizar Evento' : 'Crear Evento'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/events')}
              className="flex-1 btn-secondary py-4 flex items-center justify-center gap-2 group"
            >
              <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventForm;
