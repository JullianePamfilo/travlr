// data/seed.js
// I seed the 'trips' collection with data from trips.json.

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

require('../app_api/models/trips');
const Trip = mongoose.model('Trip');

const dbURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travlr';

(async function seed() {
  try {
    await mongoose.connect(dbURI, { serverSelectionTimeoutMS: 10000 });
    console.log(`Connected to MongoDB at ${dbURI}`);

    const filePath = path.join(__dirname, 'trips.json');
    const rawData = fs.readFileSync(filePath, 'utf-8');
    const trips = JSON.parse(rawData);

    // I make sure each trip’s start and end dates are proper Date objects.
    const normalizedTrips = trips.map(trip => ({
      ...trip,
      dates: {
        start: new Date(trip.dates.start),
        end: new Date(trip.dates.end)
      }
    }));

    await Trip.deleteMany({});
    const inserted = await Trip.insertMany(normalizedTrips);
    console.log(`I inserted ${inserted.length} trips into the database.`);
  } catch (err) {
    console.error('I ran into an error while seeding the database:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    console.log('I closed the database connection.');
  }
})();
