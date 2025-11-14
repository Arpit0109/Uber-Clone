const axios = require("axios");
const captainModel = require("../models/captainModel");

async function calculateCordinate(address) {
  const apikey = process.env.GOOGLE_MAP_API;
  const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
    address
  )}&key=${apikey}`;

  try {
    const response = await axios.get(url);
    return response.data;
  } catch (err) {
    console.error("Error fetching coordinates:", err.message);
    return json({ message: "Server error" });
  }
}

async function calculateDistanceTime(origin, destination) {
  try {
    const apikey = process.env.GOOGLE_MAP_API;

    // Google Maps Distance Matrix API
    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(
      origin
    )}&destinations=${encodeURIComponent(destination)}&key=${apikey}`;

    const response = await axios.get(url);
    const data = response.data;

    if (data.status !== "OK" || !data.rows.length) {
      throw new Error("Unable to fetch distance/time from Google Maps");
    }

    const element = data.rows[0].elements[0];
    if (element.status !== "OK") {
      throw new Error("No route found between given addresses");
    }

    const distance_meters = element.distance.value;
    const time_seconds = element.duration.value;

    // Format distance & time
    const formatDistanceTime = (distance_meters, time_seconds) => {
      const distance_km = (distance_meters / 1000).toFixed(2);
      const days = Math.floor(time_seconds / (24 * 3600));
      const hours = Math.floor((time_seconds % (24 * 3600)) / 3600);
      const minutes = Math.floor((time_seconds % 3600) / 60);

      let timeStr = "";
      if (days > 0) timeStr += `${days}d `;
      if (hours > 0) timeStr += `${hours}h `;
      if (minutes > 0) timeStr += `${minutes}m`;

      return { distance_km, time: timeStr.trim() };
    };

    return {
      origin: data.origin_addresses[0],
      destination: data.destination_addresses[0],
      distance_meters,
      time_seconds,
      ...formatDistanceTime(distance_meters, time_seconds),
    };
  } catch (err) {
    console.error("Error in calculateDistanceTime:", err.message);
    throw err;
  }
}

async function AutoCompleteSuggestion(query) {
  const apiKey = process.env.GOOGLE_MAP_API;

  try {
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
      query
    )}&key=${apiKey}`;

    const response = await axios.get(url);
    return response.data;
  } catch (err) {
    console.error(
      "Error fetching autocomplete:",
      err.response?.data || err.message
    );
    throw new Error("Failed to fetch suggestions");
  }
}

async function getCaptainInRadius(ltd, lng, radius) {
  if (!ltd || !lng || !radius) {
    return { message: "Latitude, longitude, and radius are required" };
  }
  try {
    const captains = await captainModel.find({
      location: {
        $geoWithin: {
          $centerSphere: [[ltd, lng], radius / 6371], // radius in radians
        },
      },
    });
    return captains;
  } catch (err) {
    console.error("Error fetching captains:", err.message);
  }
}

module.exports = {
  calculateDistanceTime,
  AutoCompleteSuggestion,
  calculateCordinate,
  getCaptainInRadius,
};
