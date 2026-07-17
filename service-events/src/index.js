import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import eventRoutes from './routes/event.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
connectDB();

// Rutas
app.use('/events', eventRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'service-events' });
});

app.listen(PORT, () => {
  console.log(`Service Eventos running on port ${PORT}`);
});
