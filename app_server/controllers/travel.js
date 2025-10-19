// app_server/controllers/travel.js
// I render the public trips page with optional category + price filtering.

const Trip = require('../../models/trip'); // I import the model directly

// GET /travel
module.exports.listTrips = async (req, res, next) => {
  try {
    const { category, minPrice, maxPrice } = req.query;

    // I build a Mongo filter based on query params.
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // I fetch and sort trips (newest first).
    const trips = await Trip.find(filter).sort({ createdAt: -1 }).lean();

    res.render('travel/trips', {
      title: 'Travlr Getaways',
      trips,
      filters: {
        category: category || 'All',
        minPrice: minPrice || '',
        maxPrice: maxPrice || '',
      },
      categories: ['All', 'Beaches', 'Mountains', 'Cities', 'Misc'],
      count: trips.length,
    });
  } catch (err) {
    next(err);
  }
};
