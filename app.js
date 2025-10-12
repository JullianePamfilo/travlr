// app.js
// I serve as the main Express entry point for the Travlr API.
// I expose /api endpoints, connect to MongoDB with Mongoose, and handle all API requests.

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// I establish the MongoDB connection before starting the server.
require('./app_api/models/db');

// I load all Mongoose models so controllers can use them.
require('./app_api/models/trips');   // ✅ Add this line to register the "trips" schema

// I load the API routes from app_api/routes/index.js
const apiRoutes = require('./app_api/routes');

const app = express();

app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

// I provide a simple health check endpoint to confirm the API is running.
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

// I mount all API routes under /api.
app.use('/api', apiRoutes);

// I handle any unmatched routes with a 404 response.
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`I’m listening on http://localhost:${port} and ready to handle API requests.`);
});
