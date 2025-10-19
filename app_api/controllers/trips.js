// app_api/controllers/trips.js
// I handle all CRUD (Create, Read, Update, Delete) operations for the trips collection in MongoDB.

const mongoose = require('mongoose');
const Trip = mongoose.model('trips'); // I use the 'trips' model that was registered in models/trips.js

// I list all trips in the database
const list = async (req, res) => {
  try {
    const trips = await Trip.find({}).sort({ start: 1 }).exec();
    res.status(200).json(trips);
  } catch (err) {
    console.error('Error fetching trips:', err);
    res.status(500).json({ message: 'Error fetching trips', error: err.message });
  }
};

// I return one specific trip based on its MongoDB _id
const readOne = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripid).exec();
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    res.status(200).json(trip);
  } catch (err) {
    console.error('Error reading trip:', err);
    res.status(400).json({ message: 'Invalid trip ID', error: err.message });
  }
};

// I create a brand new trip record in the database
const create = async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    console.log('Trip successfully created:', trip);
    res.status(201).json(trip);
  } catch (err) {
    console.error('Error creating trip:', err);
    res.status(400).json({ message: 'Create failed', error: err.message });
  }
};

// I update an existing trip by its ID
const update = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndUpdate(req.params.tripid, req.body, {
      new: true,
      runValidators: true,
    }).exec();

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    console.log('Trip successfully updated:', trip);
    res.status(200).json(trip);
  } catch (err) {
    console.error('Error updating trip:', err);
    res.status(400).json({ message: 'Update failed', error: err.message });
  }
};

// I delete a trip from the database by its ID
const remove = async (req, res) => {
  try {
    const deleted = await Trip.findByIdAndDelete(req.params.tripid).exec();

    if (!deleted) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    console.log('Trip successfully deleted:', deleted);
    res.status(200).json({ message: 'Deleted' });
  } catch (err) {
    console.error('Error deleting trip:', err);
    res.status(400).json({ message: 'Delete failed', error: err.message });
  }
};

// I export all CRUD functions so they can be used in the routes file
module.exports = { list, readOne, create, update, remove };
