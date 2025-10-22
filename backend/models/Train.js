const mongoose = require('mongoose');

// const trainSchema = new mongoose.Schema({
//   train_no: { type: String, required: true, unique: true },
//   name: { type: String, required: true },
//   source: { type: String, required: true },
//   destination: { type: String, required: true },
//   departure_time: { type: String, required: true },
//   arrival_time: { type: String, required: true },
//   days: [{ type: String }] // ['Mon','Tue','Wed',...]
// }, { timestamps: true });

// module.exports = mongoose.model('Train', trainSchema);


// const mongoose = require('mongoose');

const trainSchema = new mongoose.Schema({
  train_no: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  departure_time: { type: String, required: true },
  arrival_time: { type: String, required: true },
  available_days: [String], // e.g. ["Mon", "Tue", "Wed"]
  seats_available: { type: Number, default: 100 }
});

module.exports = mongoose.model('Train', trainSchema);
