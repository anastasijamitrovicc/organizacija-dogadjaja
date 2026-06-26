import express from 'express';
// Ovde sada koristimo ispravno ime funkcije: updateReservationStatus
import { createReservation, getAllReservations, updateReservationStatus } from '../controllers/reservationController.js';

const router = express.Router();

router.post('/add', createReservation);
router.get('/', getAllReservations);
// Ovde sada pozivamo tu funkciju
router.patch('/:id', updateReservationStatus);

export default router;