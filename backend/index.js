import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config'; // Ako koristiš .env fajl

// Uvoz ruta
import reservationRoutes from './routes/reservationRoutes.js'; 
import adminRoutes from './routes/admin.js'; // Dodaj i admin rute

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

const mongoURI = "mongodb+srv://anastasija:db_stela123@cluster0.xnv8dro.mongodb.net/Projekat_Dogadjaji?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(mongoURI, { family: 4 })
  .then(() => console.log("MongoDB povezan uspesno!"))
  .catch(err => console.log("Greska sa bazom:", err.message));

// REGISTRACIJA RUTA
app.use('/api/reservations', reservationRoutes);
app.use('/api/admin', adminRoutes); // Ovdje se nalazi tvoja nova ruta /all-reservations

app.get('/api/events', (req, res) => {
    res.json([{ id: 1, naziv: "Test Dogadjaj", lokacija: "Novi Sad" }]);
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server pokrenut na portu ${PORT}`);
});