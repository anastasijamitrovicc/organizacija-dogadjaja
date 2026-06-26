import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  eventName: { type: String, required: true },
  status: { type: String, default: 'Na čekanju' }
});

// 'reservations' je ime kolekcije u MongoDB-u
export default mongoose.model('Reservation', reservationSchema, 'reservations');