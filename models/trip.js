// models/trip.js
// I define the Trip schema and register the "Trip" model with Mongoose
// so controllers and routes can use it safely.

const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema(
  {
    // I keep a human-friendly unique code (e.g., B0201) for admin edits and deletes.
    code: { type: String, required: true, unique: true, trim: true },

    // What the customer sees.
    name: { type: String, required: true, trim: true },

    // Duration in days.
    length: { type: Number, required: true, min: 1 },

    // Price in USD (simple integer for now).
    price: { type: Number, required: true, min: 0 },

    // Short marketing blurb.
    description: { type: String, required: true, trim: true },

    // Optional category to support filters (matches my Angular chips + public filters).
    category: { type: String, enum: ['Beaches', 'Mountains', 'Cities', 'Misc'], default: 'Misc' }
  },
  { timestamps: true }
);

// I export the compiled model so requiring this file registers "Trip".
module.exports = mongoose.model('Trip', TripSchema);
