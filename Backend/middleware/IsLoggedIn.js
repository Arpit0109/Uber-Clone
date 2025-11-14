const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");
const captainModel = require("../models/captainModel");

async function IsLoggedIn(req, res, next) {
  try {
    let token = null;

    if (req.cookies?.token) {
      token = req.cookies.token;
    }
    if (!token && req.headers.authorization) {
      if (req.headers.authorization.startsWith("Bearer ")) {
        token = req.headers.authorization.split(" ")[1];
      }
    }

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, process.env.USER_JWT_SECRET);

    const user = await userModel.findOne({ email: decoded.email });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
}

async function IsLoggedInCaptian(req, res, next) {
  if (!req.cookies.captainToken) {
    return res.status(400).json({ message: "Unauthorize" });
  }
  try {
    const decoded = jwt.verify(
      req.cookies.captainToken,
      process.env.CAPTAIN_JWT_SECRET
    );

    let captian = await captainModel.findOne({ email: decoded.email });
    req.captian = captian;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorize" });
  }
}

module.exports = { IsLoggedIn, IsLoggedInCaptian };
