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
    const event = await Evento.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    console.error('Error al crear evento:', error);
    res.status(500).json({ message: 'Error al crear evento' });
  }
};

export const updateEvent = async (req, res) => {
  try {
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
