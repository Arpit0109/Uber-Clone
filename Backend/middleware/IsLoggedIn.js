const { jwt } = require("jsonwebtoken");
const userModel = require("../models/userModel");
const captainModel = require("../models/captainModel");

async function IsLoggedIn(req, res, next) {
  if (!req.cookies.token) {
    return res.status(401).json({ message: "Unauthorize" });
  }
  try {
    var decoded = jwt.verify(req.cookies.token, "shhhhh");
    let user = await userModel.findOne({ email: decoded.email });
    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorize" });
  }
}

async function IsLoggedInCaptian(req, res, next) {
  if (!req.cookies.token) {
    return res.status(401).json({ message: "Unauthorize" });
  }
  try {
    let decoded = jwt.verify(req.cookies.token, "shhhhhh");
    let captian = await captainModel.findOne({ email: decoded.email });
    req.captian = captian;
    return next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorize" });
  }
}

module.exports = { IsLoggedIn, IsLoggedInCaptian };
