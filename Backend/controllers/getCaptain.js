const express = require("express");

const router = express.Router();

getCaptain = async (req, res) => {
  const captain = req.captian;

  return res.json({ captain: captain });
};

module.exports = { getCaptain };
