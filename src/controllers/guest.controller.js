const Event = require('../models/Event');
const Guest = require('../models/Guests');

const registerGuestByCode = async (req, res) => {
  try {
    const rawCode = req.params.eventCode || req.params.code || req.body.eventCode;
    const { fullName } = req.body;

    if (!rawCode || typeof rawCode !== 'string' || !rawCode.trim()) {
      return res.status(400).json({ message: 'Event code is required' });
    }

    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return res.status(400).json({ message: 'Full name is required' });
    }

    const normalizedCode = rawCode.trim().toUpperCase();
    const event = await Event.findOne({ eventCode: normalizedCode });
    if (!event) {
      return res.status(404).json({ message: 'Invalid event code' });
    }

    if (event.isActive === false) {
      return res.status(400).json({ message: 'Event registration is closed' });
    }

    const currentGuestCount = await Guest.countDocuments({ event: event._id });
    if (currentGuestCount >= event.guestLimit) {
      return res.status(400).json({
        message: 'Guest limit reached: capacity is full',
        registeredCount: currentGuestCount,
        guestLimit: event.guestLimit,
      });
    }

    const guest = await Guest.create({
      fullName: fullName.trim(),
      event: event._id,
      registeredAt: new Date(),
    });

    const updatedGuestCount = currentGuestCount + 1;

    return res.status(201).json({
      message: 'Guest registered successfully',
      guest,
      guestSummary: {
        registeredCount: updatedGuestCount,
        guestLimit: event.guestLimit,
        availableSpots: event.guestLimit - updatedGuestCount,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Error registering guest',
      error: error.message,
    });
  }
};

module.exports = {
  registerGuestByCode,
};
