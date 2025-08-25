const rideModel = require("../models/rideModel");
const crypto = require("crypto");
const { calculateDistanceTime } = require("./mapServices");

async function getFare(pickup, destination) {
  if (!pickup || !destination) {
    throw new Error("PickUp and Destination are required");
  }

  const distanceTime = await calculateDistanceTime(pickup, destination);
  if (!distanceTime || !distanceTime.distance_meters) {
    throw new Error("Distance API failed");
  }

  const baseFare = { auto: 30, car: 50, motorcycle: 20 };
  const perKmRate = { auto: 10, car: 15, motorcycle: 8 };
  const perMinRate = { auto: 2, car: 3, motorcycle: 1.5 };

  const distanceKm = distanceTime.distance_meters / 1000;
  const timeMin = distanceTime.time_seconds / 60;
  const hours = Math.floor(timeMin / 60);
  const minutes = Math.round(timeMin % 60);
  const duration = hours > 0 ? `${hours} hr ${minutes} min` : `${minutes} min`;

  const fare = {
    auto: (
      baseFare.auto +
      distanceKm * perKmRate.auto +
      timeMin * perMinRate.auto
    ).toFixed(2),
    car: (
      baseFare.car +
      distanceKm * perKmRate.car +
      timeMin * perMinRate.car
    ).toFixed(2),
    motorcycle: (
      baseFare.motorcycle +
      distanceKm * perKmRate.motorcycle +
      timeMin * perMinRate.motorcycle
    ).toFixed(2),
  };

  return { fare, distanceKm, duration };
}

function generateOTP(length = 6) {
  const max = Math.pow(10, length);

  let otp = crypto.randomInt(0, max).toString();

  while (otp.length < length) {
    otp = "0" + otp;
  }
  return otp;
}

async function createRide(userId, pickup, destination, vehicleType) {
  if (!userId || !pickup || !destination || !vehicleType) {
    throw new Error("Missing required fields");
  }

  const { fare, distanceKm, duration } = await getFare(pickup, destination);

  const ride = await rideModel.create({
    userId,
    pickUp: pickup,
    destination,
    otp: generateOTP(),
    fare: fare[vehicleType.toLowerCase()],
    distance: distanceKm.toFixed(2) + "km",
    duration: duration,
  });

  return ride;
}

module.exports = { getFare, createRide, generateOTP };
