import Registration from '../models/Registration.js';
import axios from 'axios';

export const createRegistration = async (req, res) => {
  try {
    const { eventId, usuarioNombre, usuarioCorreo } = req.body;
    const userId = req.userId;

    // Verificar si el evento existe y obtener su capacidad
    const eventResponse = await axios.get(`${process.env.EVENTS_SERVICE_URL}/events/${eventId}`);
    const evento = eventResponse.data;

    // Contar inscripciones actuales para este evento
    const currentRegistrations = await Registration.countDocuments({ eventId });

    // Verificar si hay cupo disponible
    if (currentRegistrations >= evento.capacidad) {
      return res.status(400).json({ message: 'El evento no tiene cupos disponibles' });
    }

    // Crear inscripción
    const registration = await Registration.create({
      eventId,
      userId,
      usuarioNombre,
      usuarioCorreo
    });

    res.status(201).json(registration);
  } catch (error) {
    console.error('Error al crear inscripción:', error);
    if (error.response?.status === 404) {
      return res.status(404).json({ message: 'Evento no encontrado' });
    }
    res.status(500).json({ message: 'Error al crear inscripción' });
  }
};

export const deleteRegistration = async (req, res) => {
  try {
    const registration = await Registration.findByIdAndDelete(req.params.id);
    if (!registration) {
      return res.status(404).json({ message: 'Inscripción no encontrada' });
    }
    res.json({ message: 'Inscripción cancelada' });
  } catch (error) {
    console.error('Error al cancelar inscripción:', error);
    res.status(500).json({ message: 'Error al cancelar inscripción' });
  }
};

export const getAvailableEvents = async (req, res) => {
  try {
    // Obtener todos los eventos
    const eventsResponse = await axios.get(`${process.env.EVENTS_SERVICE_URL}/events`);
    const eventos = eventsResponse.data;

    // Para cada evento, contar inscripciones y verificar disponibilidad
    const availableEvents = await Promise.all(
      eventos.map(async (evento) => {
        const registrationCount = await Registration.countDocuments({ eventId: evento._id });
        const hasCapacity = registrationCount < evento.capacidad;
        
        if (hasCapacity) {
          return {
            ...evento,
            cuposDisponibles: evento.capacidad - registrationCount,
            cuposOcupados: registrationCount
          };
        }
        return null;
      })
    );

    // Filtrar eventos nulos (sin cupo)
    const filteredEvents = availableEvents.filter(event => event !== null);

    res.json(filteredEvents);
  } catch (error) {
    console.error('Error al obtener eventos disponibles:', error);
    res.status(500).json({ message: 'Error al obtener eventos disponibles' });
  }
};

export const getFullEvents = async (req, res) => {
  try {
    // Obtener todos los eventos
    const eventsResponse = await axios.get(`${process.env.EVENTS_SERVICE_URL}/events`);
    const eventos = eventsResponse.data;

    // Para cada evento, contar inscripciones y verificar si está lleno
    const fullEvents = await Promise.all(
      eventos.map(async (evento) => {
        const registrationCount = await Registration.countDocuments({ eventId: evento._id });
        const isFull = registrationCount >= evento.capacidad;
        
        if (isFull) {
          return {
            ...evento,
            cuposDisponibles: 0,
            cuposOcupados: registrationCount
          };
        }
        return null;
      })
    );

    // Filtrar eventos nulos (no llenos)
    const filteredEvents = fullEvents.filter(event => event !== null);

    res.json(filteredEvents);
  } catch (error) {
    console.error('Error al obtener eventos llenos:', error);
    res.status(500).json({ message: 'Error al obtener eventos llenos' });
  }
};

export const getEventsSummary = async (req, res) => {
  try {
    // Obtener todos los eventos
    const eventsResponse = await axios.get(`${process.env.EVENTS_SERVICE_URL}/events`);
    const eventos = eventsResponse.data;

    // Generar resumen de ocupación
    const summary = await Promise.all(
      eventos.map(async (evento) => {
        const registrationCount = await Registration.countDocuments({ eventId: evento._id });
        
        return {
          id: evento._id,
          nombre: evento.nombre,
          fecha: evento.fecha,
          lugar: evento.lugar,
          capacidad: evento.capacidad,
          cuposOcupados: registrationCount,
          cuposDisponibles: evento.capacidad - registrationCount,
          porcentajeOcupacion: ((registrationCount / evento.capacidad) * 100).toFixed(2),
          estado: registrationCount >= evento.capacidad ? 'Completo' : 'Disponible'
        };
      })
    );

    res.json(summary);
  } catch (error) {
    console.error('Error al obtener resumen de eventos:', error);
    res.status(500).json({ message: 'Error al obtener resumen de eventos' });
  }
};
