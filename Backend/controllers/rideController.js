const { createRide, getFare } = require("../Services/rideServices");

exports.createRide = async (req, res) => {
  const user = req.user;
  const userId = user._id;
  const { pickup, destination, vehicleType } = req.body;
  try {
    const ride = await createRide(userId, pickup, destination, vehicleType);
    return res.status(201).json(ride);
  } catch (err) {
    console.error("CreateRide Error:", err.message);
    return res.status(500).json({ message: err.message });
  }
};

exports.searchRide = async (req, res) => {
  const { pickup, drop } = req.query;

  try {
    const { fare } = await getFare(pickup, drop);
    return res.status(200).json(fare);
  } catch (err) {
    return res.json({ message: err });
  }
};
