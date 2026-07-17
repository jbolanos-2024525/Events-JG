import express from 'express';
import { getEvents, getEventById, createEvent, updateEvent, deleteEvent } from '../controllers/event.controller.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// GET /events - Público (para consulta de eventos disponibles)
router.get('/', getEvents);

// GET /events/:id - Público
router.get('/:id', getEventById);

// POST /events - Requiere autenticación
router.post('/', authMiddleware, createEvent);

// PUT /events/:id - Requiere autenticación
router.put('/:id', authMiddleware, updateEvent);

// DELETE /events/:id - Requiere autenticación
router.delete('/:id', authMiddleware, deleteEvent);

export default router;
