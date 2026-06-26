const Event = require('../models/Event');

// Dobij sve događaje (Admin vidi sve, Korisnik vidi svoje)
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find(); 
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Kreiraj novi događaj
exports.createEvent = async (req, res) => {
  const newEvent = new Event(req.body);
  await newEvent.save();
  res.status(201).json(newEvent);
};