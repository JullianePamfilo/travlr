// app_api/routes/index.js
// API routes for Travlr

const router = require('express').Router();

const trips = require('../controllers/trips');
const auth  = require('../controllers/auth');
const requireAuth = require('../middleware/requireAuth');

// --- public auth endpoints ---
router.post('/auth/register', auth.register);
router.post('/auth/login', auth.login);

// --- public trips (read-only) ---
router.get('/trips', trips.list);
router.get('/trips/:code', trips.getOne);

// --- admin-only CRUD ---
router.post('/trips', requireAuth(['admin']), trips.create);
router.put('/trips/:code', requireAuth(['admin']), trips.update);
router.delete('/trips/:code', requireAuth(['admin']), trips.remove);

module.exports = router;
