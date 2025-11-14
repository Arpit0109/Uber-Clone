const express = require("express");
const { IsLoggedInCaptian } = require("../middleware/IsLoggedIn");
const { getCaptain } = require("../controllers/getCaptain");

const router = express.Router();

router.get("/profile", IsLoggedInCaptian, getCaptain);

module.exports = router;
