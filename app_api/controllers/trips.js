// app_api/controllers/trips.js
// I manage how trip data is retrieved and returned for the Travlr API.

const Trip = require('../models/trips');

// I handle requests to get the full list of trips.
// When someone hits /api/trips, I’ll query MongoDB using Mongoose
// and send back a JSON array containing all the trips in the collection.
const listTrips = async (req, res) => {
  try {
    // I use .lean() for efficiency since I only need plain JS objects.
    const trips = await Trip.find().lean();
    console.log(`I found ${trips.length} trips in the database.`);
    res.status(200).json({
      message: 'Here’s the full list of trips I found.',
      count: trips.length,
      data: trips,
    });
  } catch (err) {
    console.error('I ran into an error while listing trips:', err.message);
    res.status(500).json({
      message: 'I couldn’t retrieve the list of trips right now. Please try again later.',
      error: err.message,
    });
  }
};

// I handle requests to get a single trip by its unique code (e.g., /api/trips/TOKYO06).
// I’ll look it up in the database using that code and return it as JSON.
const getTripByCode = async (req, res) => {
  try {
    const code = (req.params.code || '').toUpperCase().trim();
    console.log(`I’m searching for the trip with code: ${code}`);
    const trip = await Trip.findOne({ code }).lean();

    if (!trip) {
      console.warn(`I couldn’t find any trip with the code: ${code}`);
      return res.status(404).json({ message: `Sorry, I couldn’t find a trip with the code ${code}.` });
    }

    console.log(`I found the trip: ${trip.name}`);
    res.status(200).json({
      message: `Here’s the trip you asked for (${code}).`,
      data: trip,
    });
  } catch (err) {
    console.error('I ran into an error while fetching a specific trip:', err.message);
    res.status(500).json({
      message: 'I couldn’t retrieve that trip right now. Please try again later.',
      error: err.message,
    });
  }
};

// I export both functions so the router can call them.
module.exports = { listTrips, getTripByCode };
