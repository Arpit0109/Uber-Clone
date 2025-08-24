const express = require("express");
const { createRide } = require("../controllers/rideController");
const { IsLoggedIn } = require("../middleware/IsLoggedIn");
const router = express.Router();

router.post("/create", IsLoggedIn, createRide);

module.exports = router;
