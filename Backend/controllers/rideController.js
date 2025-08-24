const { createRide } = require("../Services/rideServices");

exports.createRide = async (req, res) => {
  const user = req.user;
  const userId = user._id;
  const { pickUp, destination, vehicleType } = req.body;

  try {
    const ride = await createRide(userId, pickUp, destination, vehicleType);
    return res.status(201).json(ride);
  } catch (err) {
    console.error("CreateRide Error:", err.message);
    return res.status(500).json({ message: err.message });
  }
};
