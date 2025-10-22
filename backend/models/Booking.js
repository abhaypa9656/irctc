const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  pnr: { type: String, required: true, unique: true },
  user: { type: String, ref: 'User', required: true },
  train_no: { type: String, required: true },
  date: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  passengers: [{
    name: String,
    age: Number,
    gender: String
  }],
  status: { type: String, default: 'CONFIRMED' }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
