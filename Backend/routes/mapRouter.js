const express = require("express");
const router = express.Router();
const {
  getCoordinate,
  getDistanceTime,
  getAutoCompleteSuggestion,
} = require("../controllers/mapController");

router.get("/get-coordinate", getCoordinate);
router.get("/get-distance-time", getDistanceTime);
router.get("/get-suggestion", getAutoCompleteSuggestion);

module.exports = router;
