const express = require("express");
const { createRide, searchRide } = require("../controllers/rideController");
const { IsLoggedIn } = require("../middleware/IsLoggedIn");
const router = express.Router();

router.post("/create", IsLoggedIn, createRide);
router.get("/get-fare", IsLoggedIn, searchRide);

module.exports = router;
