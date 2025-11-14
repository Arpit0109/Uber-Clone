const express = require("express");
const {
  createRide,
  searchRide,
  confirmRide,
  StartRide,
  EndRide,
} = require("../controllers/rideController");
const { IsLoggedIn, IsLoggedInCaptian } = require("../middleware/IsLoggedIn");
const router = express.Router();

router.post("/create", IsLoggedIn, createRide);
router.get("/get-fare", IsLoggedIn, searchRide);

router.post("/confirm", IsLoggedInCaptian, confirmRide);

router.get("/start-ride", IsLoggedIn, StartRide);

router.post("/end-ride", IsLoggedInCaptian, EndRide);

module.exports = router;
