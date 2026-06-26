import User from '../models/User.js';

// REGISTRACIJA
export const register = async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Korisnik već postoji' });

    const newUser = new User({ email, password, role });
    await newUser.save();
    res.status(201).json({ message: 'Registracija uspešna!' });
  } catch (err) {
    res.status(500).json({ message: 'Greška pri registraciji' });
  }
};

// PRIJAVA
export const login = async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || user.password !== password || user.role !== role) {
      return res.status(401).json({ message: 'Pogrešni podaci ili uloga' });
    }
    res.status(200).json({ message: 'Uspešna prijava', role: user.role });
  } catch (err) {
    res.status(500).json({ message: 'Greška servera' });
  }
};