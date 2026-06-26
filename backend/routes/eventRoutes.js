const express = require('express');
const router = express.Router();
const Event = require('../models/Event'); // Pretpostavljamo da si kreirala ovaj model
const auth = require('../middlewares/authMiddleware'); // Zaštita rute

// GET - Uzmi sve događaje (samo ulogovani mogu da vide)
router.get('/', auth, async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - Kreiraj novi događaj
router.post('/', auth, async (req, res) => {
  const newEvent = new Event(req.body);
  try {
    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;