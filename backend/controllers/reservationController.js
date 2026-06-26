import Reservation from '../models/Reservation.js';

// 1. Kreiranje rezervacije
export const createReservation = async (req, res) => {
  const { userEmail, eventName } = req.body; 
  try {
    const newRes = new Reservation({ 
      userEmail: userEmail,
      eventName: eventName, 
      status: 'Na čekanju' 
    });
    await newRes.save();
    res.status(201).json({ message: 'Rezervacija uspešna!' });
  } catch (err) {
    res.status(500).json({ message: 'Greška pri rezervaciji: ' + err.message });
  }
};

// 2. Čitanje svih rezervacija
export const getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: "Greška pri učitavanju" });
  }
};

// 3. Ažuriranje statusa
export const updateReservationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updated = await Reservation.findByIdAndUpdate(
      id, 
      { status }, 
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Greška pri ažuriranju" });
  }
};