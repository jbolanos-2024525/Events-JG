import mongoose from 'mongoose';

const eventoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  fecha: {
    type: Date,
    required: true
  },
  lugar: {
    type: String,
    required: true,
    trim: true
  },
  capacidad: {
    type: Number,
    required: true,
    min: 1
  },
  descripcion: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

const Evento = mongoose.model('Evento', eventoSchema);

export default Evento;
