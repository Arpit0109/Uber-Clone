const express = require("express");
const router = express.Router();

const userModel = require("../models/userModel");
const validator = require("validator");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
  try {
    const { FullName, email, password } = req.body;

    if (!FullName.FirstName || !email || !password) {
      return res.status(400).json({ message: "All filed are required" });
    }
    if (!validator.isEmail(email || "")) {
      return res.status(400).json({ message: "Email not vaild" });
    }
    if (!validator.isLength(password || "", { min: 6 })) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    bcrypt.genSalt(10, function (err, salt) {
      if (err)
        return res.status(500).json({ message: "Error generating salt" });

      bcrypt.hash(password, salt, async function (err, hash) {
        if (err)
          return res.status(500).json({ message: "Error hashing password" });

        try {
          await userModel.create({
            FullName,
            email,
            password: hash,
          });

          return res.status(201).json({ message: "User Created" });
        } catch (createErr) {
          return res
            .status(500)
            .json({ message: "Error creating user", error: createErr });
        }
      });
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ message: "Server Error", error: err.message });
  }
});

router.post("/login", async (req, res) => {
  let { email, password } = req.body;
  let user = await userModel.findOne({ email }).select("+password");

  try {
    if (user) {
      bcrypt.compare(password, user.password, function (err, result) {
        if (result) {
          let token = jwt.sign({ email }, "shhhhhh");
          res.cookie("token", token);
          return res.status(201).json({ message: "user Login" });
        } else {
          console.log(err);

          return res.status(401).json({ message: "Something went wrong" });
        }
      });
    } else {
      return res.status(401).json({ message: "Something went wrong" });
    }
  } catch (err) {
    return res.status(401).json({ message: err.message });
  }
});

router.get("/logout", (req, res) => {
  res.cookie("token", "");
  return res.status(401).json({ message: "cookies remove" });
});

module.exports = router;
