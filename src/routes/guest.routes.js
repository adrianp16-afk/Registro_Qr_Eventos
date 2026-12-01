const express = require('express');
const router = express.Router();
const { registerGuestByCode } = require('../controllers/guest.controller.js');
const { validateRequiredFields } = require('../middlewares/validate.middleware');

router.post(
  '/:eventCode',
  (req, res, next) => {
    if (!req.body.eventCode && req.params.eventCode) {
      req.body.eventCode = req.params.eventCode;
    }
    next();
  },
  validateRequiredFields(['eventCode', 'fullName']),
  registerGuestByCode
);

module.exports = router;
