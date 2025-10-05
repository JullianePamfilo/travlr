// app_api/models/db.js
// I manage the MongoDB connection for the Travlr API.

const mongoose = require('mongoose');
const dbURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travlr';

mongoose.set('strictQuery', true);

const connect = async () => {
  try {
    await mongoose.connect(dbURI, { serverSelectionTimeoutMS: 10000 });
    console.log(`I’m connected to MongoDB at ${dbURI}`);
  } catch (err) {
    console.error('I couldn’t connect to MongoDB:', err.message);
    throw err;
  }
};

connect();

mongoose.connection.on('connected', () => console.log('Mongoose connection established.'));
mongoose.connection.on('error', err => console.error('Mongoose connection error:', err.message));
mongoose.connection.on('disconnected', () => console.warn('Mongoose disconnected.'));

const gracefulShutdown = async (msg) => {
  try {
    await mongoose.connection.close();
    console.log(`Mongoose disconnected through ${msg}`);
    process.exit(0);
  } catch (err) {
    console.error('Error closing MongoDB connection:', err.message);
    process.exit(1);
  }
};

process.on('SIGINT', () => gracefulShutdown('app termination'));
process.on('SIGTERM', () => gracefulShutdown('platform shutdown'));

require('./trips');
