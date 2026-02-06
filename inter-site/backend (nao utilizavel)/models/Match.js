const mongoose = require('mongoose');

const MatchSchema = new mongoose.Schema({
  opponent: {
    type: String,
    required: true
  },
  competition: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  location: {
    type: String
  },
  score: {
    type: String
  }
});

module.exports = mongoose.model('Match', MatchSchema);
