const express = require('express');
const router = express.Router();
const tripsCtrl = require('../controllers/trips');
router.get('/trips', tripsCtrl.list);
router.get('/trips/:tripid', tripsCtrl.readOne);
router.post('/trips', tripsCtrl.create);
router.put('/trips/:tripid', tripsCtrl.update);
router.delete('/trips/:tripid', tripsCtrl.remove);
module.exports = router;
