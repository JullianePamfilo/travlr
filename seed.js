// seed.js
// I wrote this script to populate my Travlr MongoDB with sample trips.
// I run it manually with:  npm run seed
// It connects to the same MONGO_URI used by my app.

const mongoose = require('mongoose');
require('dotenv').config();
const Trip = require('./models/trip');

(async () => {
  try {
    const MONGO_URI =
      process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/travlr';

    console.log(`🌱 Connecting to MongoDB at ${MONGO_URI}`);
    await mongoose.connect(MONGO_URI, { dbName: undefined });

    console.log('✅ Connected. Clearing old trips...');
    await Trip.deleteMany({});

    console.log('📦 Seeding new trips...');
    const trips = [
      {
        code: 'B0201',
        name: 'Bali Beach Escape',
        length: 7,
        price: 2499,
        description:
          'A tropical getaway featuring white sand beaches and coral reefs.',
        category: 'Beaches',
      },
      {
        code: 'M0302',
        name: 'Alpine Adventure',
        length: 5,
        price: 1899,
        description:
          'A mountain hiking expedition through breathtaking alpine landscapes.',
        category: 'Mountains',
      },
      {
        code: 'C0403',
        name: 'Paris City Lights',
        length: 4,
        price: 1599,
        description:
          'A cultural city tour of Paris, including museums and fine dining.',
        category: 'Cities',
      },
      {
        code: 'X0504',
        name: 'Mystery Getaway',
        length: 3,
        price: 899,
        description:
          'A surprise trip to an undisclosed location — I love the mystery!',
        category: 'Misc',
      },
    ];

    await Trip.insertMany(trips);
    console.log(`✅ Inserted ${trips.length} trips successfully.`);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected.');
  }
})();
