// app.js
// bootstrap Express, connect to Mongo, register my Handlebars engine,
// load my Mongoose models (BEFORE controllers), and mount routes.

const path = require('path');
const express = require('express');
const morgan = require('morgan');
const compression = require('compression');
const helmet = require('helmet');
const { engine } = require('express-handlebars');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

/* ------------------------- 1) I connect to MongoDB ------------------------ */
const MONGO_URI =
  process.env.MONGO_URI ||
  'mongodb://127.0.0.1:27017/travlr'; // I use a sensible local default for dev

mongoose
  .connect(MONGO_URI, { dbName: undefined })
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => {
    console.error('❌ Mongo connection error:', err.message);
    process.exit(1);
  });

/* ------ 2) I register my models BEFORE any controller/route requires them -- */
require('./models/trip'); // registers mongoose.model('Trip')

/* -------------------------- 3) App-level middleware ----------------------- */
app.use(morgan('dev'));
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// I expose /public for css/img/js
app.use(express.static(path.join(__dirname, 'public')));

/* ---------------------------- 4) View engine (HBS) ------------------------ */
app.engine(
  'hbs',
  engine({
    extname: '.hbs',
    defaultLayout: false,
    partialsDir: path.join(__dirname, 'app_server', 'views', 'partials'),
    layoutsDir: false,
    // I add a tiny helper I use in the public price filter UI.
    helpers: {
      eq: (a, b) => a === b,
    },
  })
);
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

/* ------------------------------- 5) Routes -------------------------------- */
// Public site (Express MVC)
const travelRouter = require('./app_server/routes/travel');
app.use('/', travelRouter);

// ✅ My API is bundled in app_api/routes/index.js, so I mount it once at /api
app.use('/api', require('./app_api/routes'));

// A tiny health check
app.get('/health', (req, res) => res.json({ ok: true }));

/* ------------------------------ 6) Startup -------------------------------- */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Travlr server running at http://localhost:${PORT}`);
});
