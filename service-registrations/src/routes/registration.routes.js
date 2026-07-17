import express from 'express';
import { createRegistration, deleteRegistration, getAvailableEvents, getFullEvents, getEventsSummary } from '../controllers/registration.controller.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// POST /registrations - Requiere autenticación
router.post('/', authMiddleware, createRegistration);

// DELETE /registrations/:id - Requiere autenticación
router.delete('/:id', authMiddleware, deleteRegistration);

// GET /events/available - Requiere autenticación
router.get('/events/available', authMiddleware, getAvailableEvents);

// GET /events/full - Requiere autenticación
router.get('/events/full', authMiddleware, getFullEvents);

// GET /events/summary - Requiere autenticación
router.get('/events/summary', authMiddleware, getEventsSummary);

export default router;
