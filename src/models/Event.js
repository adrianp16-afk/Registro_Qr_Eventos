const mongoose = require('mongoose');


const eventSchema = new mongoose.Schema({
  eventName: {
    type: String,
    required: [true, 'Event name is required']
  },
  description: {
    type: String
  },
  date: {
    type: Date,
    required: [true, 'Event date is required']
  },
  location: {
    type: String
  },
  guestLimit: {
    type: Number,
    required: [true, 'Guest limit is required']
  },
  invitationImage: {
    type: String, 
    default: ''
  },
  eventCode: {
    type: String, 
    required: [true, 'Event code is required'],
    unique: true
  },
  qrInvitation: {
    type: String, 
    default: ''
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: [true, 'Creator user is required']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);