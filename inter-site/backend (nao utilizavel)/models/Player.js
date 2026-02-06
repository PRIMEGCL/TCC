const mongoose = require('mongoose');

const PlayerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  position: {
    type: String,
    required: true
  },
  number: {
    type: Number,
    required: true
  },
  photo: {
    type: String
  },
  nationality: {
    type: String
  },
  birthDate: {
    type: Date
  }
});

module.exports = mongoose.model('Player', PlayerSchema);
