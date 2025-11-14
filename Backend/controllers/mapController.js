const axios = require("axios");
const {
  calculateDistanceTime,
  AutoCompleteSuggestion,
  calculateCordinate,
} = require("../Services/mapServices");
const captainModel = require("../models/captainModel");

exports.getCoordinate = async (req, res) => {
  const { address } = req.query;

  if (!address) {
    return res.status(400).json({ message: "Address is required" });
  }

  try {
    const data = await calculateCordinate(address);

    if (data.status === "OK" && data.results.length > 0) {
      const location = data.results[0].geometry.location;
      const lat = location.lat;
      const lng = location.lng;

      return res.status(200).json({ lat, lng });
    } else {
      return res.status(404).json({ message: "No results found" });
    }
  } catch (err) {
    return res.status(400).json({ message: "Server error" });
  }
};

exports.getDistanceTime = async (req, res) => {
  const { origin, destination } = req.query;

  if (!origin || !destination) {
    return res
      .status(400)
      .json({ message: "Origin and destination are required" });
  }

  try {
    const data = await calculateDistanceTime(origin, destination);
    res.json(data);
  } catch (err) {
    console.error("Error fetching distance/time:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAutoCompleteSuggestion = async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ message: "Query is required" });
  }

  try {
    const response = await AutoCompleteSuggestion(query);
    return res.status(200).json(response);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


