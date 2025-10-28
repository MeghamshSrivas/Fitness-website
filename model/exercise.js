const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  duration: Number, // in minutes
  intensity: { type: String, enum: ['Low', 'Moderate', 'High', 'Very High'] },
  calories: Number, // calories burned
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Exercise', exerciseSchema);
