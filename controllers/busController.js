const { Bus, Booking, User } = require("../models");

exports.createBus = async (req, res) => {
  try {
    const bus = await Bus.create(req.body);
    res.json(bus);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBusBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { busId: req.params.id },
      include: [{ model: User, attributes: ["name", "email"] }]
    });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
