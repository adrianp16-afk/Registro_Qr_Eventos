const express = require('express');
const router = express.Router();
const { registerGuestByCode } = require('../controllers/guest.controller.js');
const { validateRequiredFields } = require('../middlewares/validate.middleware');

router.post(
  '/register',
  validateRequiredFields(['eventCode', 'fullName']),
  registerGuestByCode
);

module.exports = router;