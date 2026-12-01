// Import Mongoose so we can check if URL IDs match MongoDB's ObjectId format.
const mongoose = require('mongoose');

/**
 * Validates that the request body includes a non-empty 'token' string
 * when a QR code containing a token is scanned.
 */
function validateQrScan(req, res, next) {
  // Read 'token' from the JSON body sent by the client.
  const { token } = req.body;

  // Reject missing, non-string, or whitespace-only values with HTTP 400.
  if (typeof token !== 'string' || !token.trim()) {
    return res.status(400).json({
      ok: false,
      message: 'token is required and must be a non-empty string.',
    });
  }

  // Save the trimmed token back to req.body so the controller gets clean input.
  req.body.token = token.trim();

  // Everything is valid: continue to the next middleware or controller.
  return next();
}

/**
 * Validates that a route parameter (such as :id or :eventId) is a valid
 * MongoDB ObjectId before hitting Mongoose models.
 *
 * @param {string} paramName - Name of the parameter in req.params.
 * @returns {Function} Express middleware function.
 */
function validateObjectId(paramName = 'id') {
  return (req, res, next) => {
    const idValue = req.params[paramName];

    // mongoose.Types.ObjectId.isValid() checks if idValue has valid ObjectId syntax.
    if (!idValue || !mongoose.Types.ObjectId.isValid(idValue)) {
      return res.status(400).json({
        ok: false,
        message: `Invalid ${paramName} format.`,
      });
    }

    return next();
  };
}

// Export the middleware functions so route files can use them.
module.exports = {
  validateQrScan,
  validateObjectId,
};