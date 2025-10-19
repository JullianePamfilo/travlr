// app_server/routes/index.js
const express = require('express');
const router = express.Router();

const travelCtrl = require('../controllers/travel');

// Home page
router.get('/', (req, res) => res.render('index', { title: 'Travlr Getaways' }));

// Travel page (the one I need!)
router.get('/travel', travelCtrl.tripsList);

// About & Contact (optional)
router.get('/about', travelCtrl.aboutPage);
router.get('/contact', travelCtrl.contactPage);

module.exports = router;
