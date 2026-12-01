const express = require('express');
const router = express.Router();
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

router.get('/:id', verifyToken, validateObjectId('id'), getEventDetails);

router.delete('/:id', verifyToken, validateObjectId('id'), deleteEvent);

module.exports = router;