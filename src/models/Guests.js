const mongoose = require('mongoose');

const guestSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required']
  },
  event: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Event',
    required: [true, 'Event is required']
  },
  registeredAt: {
    type: Date,
    default: Date.now 
  }
});

module.exports = mongoose.model('Guest', guestSchema);