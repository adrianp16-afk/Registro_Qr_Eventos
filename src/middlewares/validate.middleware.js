const mongoose = require('mongoose');

// 1. Check if the ID in the URL is a valid MongoDB ObjectId
function validateObjectId(paramName) {
  return function (req, res, next) {
    const id = req.params[paramName];

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }

    next();
  };
}

// 2. Check if all required fields were sent in req.body
function validateRequiredFields(fields) {
  return function (req, res, next) {
    const missing = [];

    for (let i = 0; i < fields.length; i++) {
      const fieldName = fields[i];
      const value = req.body[fieldName];

      if (!value || String(value).trim() === '') {
        missing.push(fieldName);
      }
    }

    if (missing.length > 0) {
      return res.status(400).json({
        message: 'Missing required fields',
        missing: missing
      });
    }

    next();
  };
}

module.exports = {
  validateObjectId,
  validateRequiredFields
};