const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin','editor','viewer'], default: 'admin' }
}, { timestamps: true });

UserSchema.methods.setPassword = async function (plain) {
  const saltRounds = 10;
  this.passwordHash = await bcrypt.hash(plain, saltRounds);
};

UserSchema.methods.validatePassword = async function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

module.exports = mongoose.model('User', UserSchema);
