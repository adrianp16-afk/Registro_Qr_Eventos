const mongoose = require('mongoose');

const validateObjectId = (...paramNames) => (req, res, next) => {
  for (const name of paramNames) {
    if (!mongoose.Types.ObjectId.isValid(req.params[name])) {
      return res.status(400).json({ message: `Parameter '${name}' is not a valid ID` });
    }
  }
  next();
};

const validateRequiredFields = (fields) => (req, res, next) => {
  const list = Array.isArray(fields) ? fields : [fields];
  const missing = list.filter((field) => {
    const value = req.body ? req.body[field] : undefined;
    return value === undefined || value === null || String(value).trim() === '';
  });

  if (missing.length > 0) {
    return res.status(400).json({ message: 'Missing required fields', missing });
  }
  next();
};

module.exports = {
  validateObjectId,
  validateRequiredFields
};