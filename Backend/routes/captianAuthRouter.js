const express = require("express");
const router = express.Router();

const captianModel = require("../models/captainModel");
const validator = require("validator");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
  try {
    const { FullName, email, password, vehicle } = req.body;

    if (!vehicle) {
      return res.status(200).json({ message: "add vehicle" });
    }

    if (
      !FullName.FirstName ||
      !email ||
      !password ||
      !vehicle.color ||
      !vehicle.plate ||
      !vehicle.vehicleType ||
      !vehicle.capacity
    ) {
      return res.status(200).json({ message: "All filed are required" });
    }
    if (!validator.isEmail(email || "")) {
      return res.status(200).json({ message: "Email not vaild" });
    }
    if (!validator.isLength(password || "", { min: 6 })) {
      return res
        .status(200)
        .json({ message: "Password must be at least 6 characters long" });
    }
    if (!validator.isLength(vehicle.plate || "", { min: 3 })) {
      return res.status(200).json({
        message: "vechicle plate  must be at least 3 characters long",
      });
    }
    if (
      !validator.isIn(vehicle.vehicleType || "", ["car", "motorcycle", "auto"])
    ) {
      return res.status(200).json({ message: "Invalid vehicle" });
    }

    const existingCaptian = await captianModel.findOne({ email });
    if (existingCaptian) {
      return res.status(200).json({ message: "Captian already exists" });
    }

    bcrypt.genSalt(10, function (err, salt) {
      if (err)
        return res.status(500).json({ message: "Error generating salt" });

      bcrypt.hash(password, salt, async function (err, hash) {
        if (err)
          return res.status(500).json({ message: "Error hashing password" });

        try {
          await captianModel.create({
            FullName: {
              FirstName: FullName.FirstName,
              LastName: FullName.LastName,
            },
            email,
            password: hash,
            vehicle: {
              color: vehicle.color,
              plate: vehicle.plate,
              capacity: vehicle.capacity,
              vehicleType: vehicle.vehicleType,
            },
          });

          return res.status(201).json({ message: "Captian Created" });
        } catch (createErr) {
          return res
            .status(500)
            .json({ message: "Error creating Captian", error: createErr });
        }
      });
    });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Server Error", error: err.message });
  }
});

router.post("/login", async (req, res) => {
  let { email, password } = req.body;

  if (!validator.isEmail(email || "")) {
    return res.status(200).json({ message: "Email not vaild" });
  }
  if (!validator.isLength(password || "", { min: 6 })) {
    return res
      .status(200)
      .json({ message: "Password must be at least 6 characters long" });
  }

  let Captian = await captianModel.findOne({ email }).select("+password");

  try {
    if (Captian) {
      bcrypt.compare(password, Captian.password, function (err, result) {
        if (result) {
          let captainToken = jwt.sign(
            { email },
            process.env.CAPTAIN_JWT_SECRET
          );
          res.cookie("captainToken", captainToken);
          return res
            .status(201)
            .json({ message: "Captian Login", captainToken: captainToken });
        } else {
          console.log(err);

          return res.status(200).json({ message: "Something went wrong" });
        }
      });
    } else {
      return res.status(200).json({ message: "Something went wrong" });
    }
  } catch (err) {
    return res.status(401).json({ message: err.message });
  }
});

router.get("/logout", (req, res) => {
  res.cookie("captainToken", "");
  return res.status(200).json({ message: "cookies remove" });
});

module.exports = router;
