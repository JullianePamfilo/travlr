// app_api/models/user.js
// I store admin/user accounts used for logging in.

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email:    { type: String, unique: true, required: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role:     { type: String, enum: ['admin', 'user'], default: 'admin' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
