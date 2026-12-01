const crypto = require('crypto');
const QRCode = require('qrcode');
const Event = require('../models/Event');
const Guest = require('../models/Guests');

const generateUniqueEventCode = async () => {
  let code = '';
  let exists = true;

  while (exists) {
    code = crypto.randomBytes(4).toString('hex').toUpperCase();
    const existingEvent = await Event.findOne({ eventCode: code });
    exists = Boolean(existingEvent);
  }

  return code;
};

const createEvent = async (req, res) => {
  try {
    const { eventName, description, date, location, guestLimit, invitationImage } = req.body;

    const eventCode = await generateUniqueEventCode();
    const frontendUrl = (process.env.FRONTEND_URL || 'http://localhost:5500').replace(/\/+$/, '');
    const guestRegistrationUrl = `${frontendUrl}/register_guest.html?code=${eventCode}`;
    const qrInvitation = await QRCode.toDataURL(guestRegistrationUrl);

    const event = await Event.create({
      eventName,
      description,
      date,
      location,
      guestLimit,
      invitationImage,
      eventCode,
      qrInvitation,
      createdBy: req.userId,
      isActive: true,
    });

    return res.status(201).json({
      message: 'Event created successfully',
      event,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Error creating event',
      error: error.message,
    });
  }
};

const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ createdBy: req.userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: 'Events retrieved successfully',
      events,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Error retrieving events',
      error: error.message,
    });
  }
};

const getEventDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied: you do not own this event' });
    }

    const guests = await Guest.find({ event: event._id }).sort({ registeredAt: -1 });
    const registeredCount = guests.length;

    return res.status(200).json({
      message: 'Event details retrieved successfully',
      event,
      guestSummary: {
        registeredCount,
        guestLimit: event.guestLimit,
        availableSpots: Math.max(0, event.guestLimit - registeredCount),
        isFull: registeredCount >= event.guestLimit,
      },
      guests,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Error retrieving event details',
      error: error.message,
    });
  }
};

const getEventByCode = async (req, res) => {
  try {
    const { code } = req.params;
    const event = await Event.findOne({
      eventCode: code.trim().toUpperCase(),
      isActive: true,
    });

    if (!event) {
      return res.status(404).json({ message: 'Event not found or inactive' });
    }

    return res.status(200).json(event);
  } catch (error) {
    return res.status(500).json({
      message: 'Error retrieving event',
      error: error.message,
    });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Guest.deleteMany({ event: event._id });
    await Event.findByIdAndDelete(id);

    return res.status(200).json({ message: 'Event deleted successfully' });
  } catch (error) {
    return res.status(500).json({
      message: 'Error deleting event',
      error: error.message,
    });
  }
};

module.exports = {
  createEvent,
  getMyEvents,
  getEventDetails,
  getEventByCode,
  deleteEvent,
};


