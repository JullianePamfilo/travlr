// app.js
// Main entry point for the Travlr API (Module 7 – Secure Full Stack).
// This file configures Express, connects to MongoDB, registers models and routes,
// and starts the API server with proper error handling and logging.

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// 1. Connect to MongoDB before starting the server
require('./app_api/models/db');

// 2. Load all models so controllers can use them
require('./app_api/models/trips');
require('./app_api/models/user');

// 3. Import API routes
const apiRoutes = require('./app_api/routes');

const app = express();

// 4. Core middleware setup
app.use(morgan('dev'));          // Log HTTP requests to console
app.use(express.json());         // Parse incoming JSON requests
app.use(express.urlencoded({ extended: true })); // Support form submissions
app.use(cors());                 // Enable CORS for Angular front-end

// 5. Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    message: 'Travlr API is healthy',
    timestamp: new Date().toISOString()
  });
});

// 6. Mount all API routes under /api
app.use('/api', apiRoutes);

// 7. Serve static assets in production (if applicable)
app.use(express.static(path.join(__dirname, 'public')));

// 8. Handle 404 for undefined routes
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

// 9. Global error handler for unexpected server errors
app.use((err, req, res, next) => {
  console.error('Unexpected error:', err);
  res.status(500).json({
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 10. Start the Express server
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('---------------------------------------');
  console.log(`Travlr API is running at http://localhost:${port}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('---------------------------------------');
});
