// app_api/models/trips.js
// I define the Trip model schema used by the Travlr API.
// This version aligns with the controller that references mongoose.model('trips').

const mongoose = require('mongoose');

// I define a small schema to represent price details for a trip.
const priceSchema = new mongoose.Schema({
  amount: { type: Number, required: true, min: 0 },
  currency: { type: String, required: true, enum: ['USD', 'EUR', 'GBP'] }
}, { _id: false });

// I define a schema for the date range of a trip.
const dateRangeSchema = new mongoose.Schema({
  start: { type: Date, required: true },
  end:   { type: Date, required: true }
}, { _id: false });

// I define the main Trip schema that describes all trip data.
const tripSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Trip code is required'],
    unique: true,
    uppercase: true,
    trim: true,
    match: /^[A-Z0-9-]{3,10}$/ // I only allow 3–10 characters, uppercase letters, numbers, or dashes.
  },
  name: {
    type: String,
    required: [true, 'Trip name is required'],
    trim: true,
    minlength: 3,
    maxlength: 80
  },
  length: {
    type: Number,
    required: true,
    min: 1,
    max: 60
  },
  resort: {
    type: String,
    required: true,
    trim: true
  },
  // I define price details using a subdocument schema.
  perPerson: {
    type: priceSchema,
    required: true
  },
  // I define trip start and end dates using a nested date range schema.
  dates: {
    type: dateRangeSchema,
    required: true,
    validate: {
      validator: function (v) {
        return v.start <= v.end; // I make sure the start date comes before the end date.
      },
      message: 'Start date must be before end date'
    }
  },
  image: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true,
    maxlength: 1000
  },
  createdAt: { type: Date, default: Date.now }
}, {
  timestamps: true // I let Mongoose maintain createdAt and updatedAt automatically.
});

// I add an index to help queries by resort and start date run faster.
tripSchema.index({ resort: 1, 'dates.start': 1 });

//I register this schema as 'trips' to match what my controller expects.
mongoose.model('trips', tripSchema);
