// data/seedAdmin.js
require('dotenv').config();
const mongoose = require('mongoose');
require('../app_api/models/user');
const User = mongoose.model('User');

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travlr');
    const email = 'admin@travlr.test';
    const password = 'Admin123!';

    let user = await User.findOne({ email });
    if (!user) user = new User({ email, role: 'admin', passwordHash: 'temp' });
    await user.setPassword(password);
    await user.save();

    console.log('Admin user created:');
    console.log('Email:', email);
    console.log('Password:', password);
    process.exit(0);
  } catch (err) {
    console.error('Error seeding admin:', err);
    process.exit(1);
  }
})();
