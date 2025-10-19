// app_server/routes/travel.js
// I expose the public /travel page that shows trips and lets visitors filter by price/category.

const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/travel');

router.get('/travel', ctrl.listTrips);

// I can add other marketing/static pages here later if needed.
module.exports = router;
