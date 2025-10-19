// app_api/controllers/trips.js
// Read + Admin CRUD endpoints for trips

const Trip = require('../../app_server/models/trip');

// GET /api/trips  -> list all trips (optionally by category ?category=Beaches)
exports.list = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const trips = await Trip.find(query).sort({ createdAt: -1 }).lean();
    res.json(trips);
  } catch (err) {
    console.error('API list error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/trips/:code  -> get one by code
exports.getOne = async (req, res) => {
  try {
    const trip = await Trip.findOne({ code: req.params.code }).lean();
    if (!trip) return res.status(404).json({ message: 'Not found' });
    res.json(trip);
  } catch (err) {
    console.error('API getOne error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/trips  -> create (admin only)
exports.create = async (req, res) => {
  try {
    const { code, name, length, price, description, category } = req.body;
    if (!code || !name || !length || !price || !description) {
      return res.status(400).json({ message: 'code, name, length, price, description are required' });
    }

    const exists = await Trip.findOne({ code });
    if (exists) return res.status(409).json({ message: 'code already exists' });

    const created = await Trip.create({ code, name, length, price, description, category });
    res.status(201).json(created);
  } catch (err) {
    console.error('API create error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/trips/:code  -> update by code (admin only)
exports.update = async (req, res) => {
  try {
    const { code } = req.params;
    const update = req.body;

    const updated = await Trip.findOneAndUpdate({ code }, update, { new: true });
    if (!updated) return res.status(404).json({ message: 'Not found' });

    res.json(updated);
  } catch (err) {
    console.error('API update error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/trips/:code  -> delete by code (admin only)
exports.remove = async (req, res) => {
  try {
    const { code } = req.params;
    const result = await Trip.deleteOne({ code });
    if (!result.deletedCount) return res.status(404).json({ message: 'Not found' });
    res.status(204).end();
  } catch (err) {
    console.error('API delete error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
