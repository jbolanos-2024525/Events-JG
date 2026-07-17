import Evento from '../models/Evento.js';

export const getEvents = async (req, res) => {
  try {
    const events = await Evento.find().sort({ fecha: 1 });
    res.json(events);
  } catch (error) {
    console.error('Error al obtener eventos:', error);
    res.status(500).json({ message: 'Error al obtener eventos' });
  }
};

export const getEventById = async (req, res) => {
  try {
    const event = await Evento.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Evento no encontrado' });
    }
    res.json(event);
  } catch (error) {
    console.error('Error al obtener evento:', error);
    res.status(500).json({ message: 'Error al obtener evento' });
  }
};

export const createEvent = async (req, res) => {
  try {
    const { nombre, fecha, lugar, capacidad, descripcion } = req.body;

    // Validaciones básicas
    if (!nombre || !fecha || !lugar || !capacidad) {
      return res.status(400).json({ message: 'Nombre, fecha, lugar y capacidad son requeridos' });
    }

    // Validar longitud de campos
    if (nombre.trim().length < 3) {
      return res.status(400).json({ message: 'El nombre debe tener al menos 3 caracteres' });
    }

    if (nombre.trim().length > 100) {
      return res.status(400).json({ message: 'El nombre no puede exceder 100 caracteres' });
    }

    if (lugar.trim().length < 3) {
      return res.status(400).json({ message: 'El lugar debe tener al menos 3 caracteres' });
    }

    if (lugar.trim().length > 100) {
      return res.status(400).json({ message: 'El lugar no puede exceder 100 caracteres' });
    }

    // Validar capacidad
    if (!Number.isInteger(capacidad) || capacidad < 1) {
      return res.status(400).json({ message: 'La capacidad debe ser un número entero positivo' });
    }

    if (capacidad > 10000) {
      return res.status(400).json({ message: 'La capacidad no puede exceder 10000' });
    }

    // Validar fecha
    const eventDate = new Date(fecha);
    if (isNaN(eventDate.getTime())) {
      return res.status(400).json({ message: 'La fecha no es válida' });
    }

    // Validar descripción opcional
    if (descripcion && descripcion.length > 500) {
      return res.status(400).json({ message: 'La descripción no puede exceder 500 caracteres' });
    }

    const event = await Evento.create({ nombre, fecha, lugar, capacidad, descripcion });
    res.status(201).json(event);
  } catch (error) {
    console.error('Error al crear evento:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Error de validación: ' + error.message });
    }
    res.status(500).json({ message: 'Error al crear evento' });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const { nombre, fecha, lugar, capacidad, descripcion } = req.body;

    // Validaciones básicas si se proporcionan campos
    if (nombre !== undefined) {
      if (nombre.trim().length < 3) {
        return res.status(400).json({ message: 'El nombre debe tener al menos 3 caracteres' });
      }
      if (nombre.trim().length > 100) {
        return res.status(400).json({ message: 'El nombre no puede exceder 100 caracteres' });
      }
    }

    if (lugar !== undefined) {
      if (lugar.trim().length < 3) {
        return res.status(400).json({ message: 'El lugar debe tener al menos 3 caracteres' });
      }
      if (lugar.trim().length > 100) {
        return res.status(400).json({ message: 'El lugar no puede exceder 100 caracteres' });
      }
    }

    if (capacidad !== undefined) {
      if (!Number.isInteger(capacidad) || capacidad < 1) {
        return res.status(400).json({ message: 'La capacidad debe ser un número entero positivo' });
      }
      if (capacidad > 10000) {
        return res.status(400).json({ message: 'La capacidad no puede exceder 10000' });
      }
    }

    if (fecha !== undefined) {
      const eventDate = new Date(fecha);
      if (isNaN(eventDate.getTime())) {
        return res.status(400).json({ message: 'La fecha no es válida' });
      }
    }

    if (descripcion !== undefined && descripcion.length > 500) {
      return res.status(400).json({ message: 'La descripción no puede exceder 500 caracteres' });
    }

    const event = await Evento.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!event) {
      return res.status(404).json({ message: 'Evento no encontrado' });
    }
    res.json(event);
  } catch (error) {
    console.error('Error al actualizar evento:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Error de validación: ' + error.message });
    }
    res.status(500).json({ message: 'Error al actualizar evento' });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const event = await Evento.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Evento no encontrado' });
    }
    res.json({ message: 'Evento eliminado' });
  } catch (error) {
    console.error('Error al eliminar evento:', error);
    res.status(500).json({ message: 'Error al eliminar evento' });
  }
};
