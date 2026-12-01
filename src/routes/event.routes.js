const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const Guest = require('../models/Guests');
const {
  createEvent,
  getMyEvents,
  getEventDetails,
  getEventByCode,
  deleteEvent,
} = require('../controllers/event.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const {
  validateObjectId,
  validateRequiredFields,
} = require('../middlewares/validate.middleware');

router.post(
  '/',
  verifyToken,
  validateRequiredFields(['eventName', 'date', 'guestLimit']),
  createEvent
);

router.get('/', verifyToken, getMyEvents);

router.get('/code/:code', getEventByCode);

router.get('/:id/guests', verifyToken, validateObjectId('id'), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.createdBy && event.createdBy.toString() !== String(req.userId)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const guests = await Guest.find({ event: event._id }).sort({ registeredAt: -1 });
    return res.status(200).json({ guests });
  } catch (error) {
    return res.status(500).json({ message: 'Error loading guests', error: error.message });
  }
});

router.get('/:id', verifyToken, validateObjectId('id'), getEventDetails);

router.delete('/:id', verifyToken, validateObjectId('id'), deleteEvent);

module.exports = router;

router.delete('/:id', verifyToken, validateObjectId('id'), deleteEvent);

module.exports = router;
