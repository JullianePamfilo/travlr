const express = require('express');
const router = express.Router();

const requireAuth = require('../middleware/requireAuth');
const authCtrl = require('../controllers/auth');
const tripsCtrl = require('../controllers/trips');

// 1) Auth route
router.post('/auth/login', authCtrl.login);

// 2) Public reads  
router.get('/trips',        tripsCtrl.list || tripsCtrl.tripsList);
router.get('/trips/:tripid',tripsCtrl.readOne || tripsCtrl.tripsFindByCode);

// 3) Protected writes
router.post('/trips',              requireAuth, (tripsCtrl.create     || tripsCtrl.tripsCreate));
router.put('/trips/:tripid',       requireAuth, (tripsCtrl.update     || tripsCtrl.tripsUpdateOne));
router.delete('/trips/:tripid',    requireAuth, (tripsCtrl.remove     || tripsCtrl.tripsDeleteOne));

module.exports = router;
