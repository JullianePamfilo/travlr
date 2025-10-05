// app_api/routes/index.js
// I organize and expose all API routes for the Travlr application.

const express = require('express');
const router = express.Router();

// I import the trip controller functions so I can route API calls to them.
const { listTrips, getTripByCode } = require('../controllers/trips');

// I handle requests to get all trips.
router.get('/trips', listTrips);

// I handle requests to get a specific trip by its code.
router.get('/trips/:code', getTripByCode);

module.exports = router;
