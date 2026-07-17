import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import registrationRoutes from './routes/registration.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
connectDB();

// Rutas
app.use('/registrations', registrationRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'service-registrations' });
});

app.listen(PORT, () => {
  console.log(`Service Registrations running on port ${PORT}`);
});
