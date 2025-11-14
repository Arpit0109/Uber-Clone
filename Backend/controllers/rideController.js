const rideModel = require("../models/rideModel");
const {
  calculateCordinate,
  getCaptainInRadius,
} = require("../Services/mapServices");
const { createRide, getFare } = require("../Services/rideServices");
const { sendMessageToSocketId } = require("../socket");
const { getCoordinate } = require("./mapController");

exports.createRide = async (req, res) => {
  const user = req.user;
  const userId = user._id;
  const { pickup, destination, vehicleType } = req.body;

  try {
    const ride = await createRide(userId, pickup, destination, vehicleType);
    res.status(201).json(ride);

    const pickupCoordinates = await calculateCordinate(pickup);
    const pickupData = await calculateCordinate(pickup);
    if (pickupData.status !== "OK" || pickupData.results.length === 0) {
      return res.status(400).json({ message: "Invalid pickup address" });
    }
    const pickupLocation = pickupData.results[0].geometry.location;
    const captainRadius = await getCaptainInRadius(
      pickupLocation.lat,
      pickupLocation.lng,
      10
    ); // 10 km radius

    ride.otp = "";
    ridewithuUser = await rideModel
      .findOne({ _id: ride._id })
      .populate("userId");

    captainRadius.map((captain) => {
      sendMessageToSocketId(captain.socketId, {
        event: "new-ride",
        data: ridewithuUser,
      });
    });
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

exports.confirmRide = async (req, res) => {
  const { rideId, captainId } = req.body;

  try {
    await rideModel.findOneAndUpdate(
      { _id: rideId },
      {
        captainId: captainId,
        status: "accepted",
      }
    );
    const ride = await rideModel
      .findOne({ _id: rideId })
      .populate("userId")
      .populate("captainId")
      .select("+otp");

    sendMessageToSocketId(ride.userId.socketId, {
      event: "ride-confirmed",
      data: ride,
    });

    return res.status(200).json(ride);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.StartRide = async (req, res) => {
  const { otp, rideId } = req.query;

  const ride = await rideModel
    .findOne({ _id: rideId })
    .populate("userId")
    .populate("captainId")
    .select("+otp");

  if (!ride) {
    return res.status(404).json({ message: "Ride not found" });
  }
  if (ride.status !== "accepted") {
    return res.status(400).json({ message: "Ride not accepted yet" });
  }
  if (ride.otp !== otp) {
    return res.status(200).json({ message: "Invalid OTP" });
  }

  const updateride = await rideModel.findOneAndUpdate(
    { _id: rideId },
    {
      status: "ongoing",
    }
  );

  res
    .status(201)
    .json({ message: "Ride started successfully", ride: updateride });

  sendMessageToSocketId(ride.userId.socketId, {
    event: "ride-started",
    data: ride,
  });
};

exports.EndRide = async (req, res) => {
  const { rideId } = req.body;
  console.log("EndRide hit ✅", req.body);
  const captain = req.captian;

  console.log("captain id", captain._id);

  const ride = await rideModel
    .findOne({ _id: rideId, captainId: captain._id })
    .populate("userId")
    .populate("captainId");

  console.log(" ride detils", ride);

  if (!ride) {
    return res.status(404).json({ message: "Ride not found" });
  }

  if (ride.status !== "ongoing") {
    return res.status(400).json({ message: "Ride is not ongoing" });
  }

  await rideModel.findOneAndUpdate({ _id: rideId }, { status: "completed" });

  sendMessageToSocketId(ride.userId.socketId, {
    event: "ride-ended",
    data: ride,
  });
  return res.status(200).json({ message: "Ride ended successfully", ride });
};
