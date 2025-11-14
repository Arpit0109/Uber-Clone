const express = require("express");
const { IsLoggedIn } = require("../middleware/IsLoggedIn");

const router = express.Router();

router.get("/profile", IsLoggedIn, (req, res) => {
  res.status(200).json({ user: req.user });
});

module.exports = router;
