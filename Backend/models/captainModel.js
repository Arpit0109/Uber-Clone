const mongoose = require("mongoose");

const CaptainSchema = mongoose.Schema({
  FullName: {
    FirstName: {
      type: String,
      required: true,
      minlength: [3, "First Name must be at List 3 charcter long"],
    },
    LastName: {
      type: String,
      minlength: [3, "Last Name must be at List 3 charcter long"],
    },
  },
  email: {
    type: String,
    required: true,
    minlength: [5, "email must be at List 3 charcter long"],
  },
  password: {
    type: String,
    required: true,
    select: false,
    minlength: [5, "password must be at List 3 charcter long"],
  },
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "inactive",
  },
  vehicle: {
    color: {
      type: String,
      required: true,
    },
    plate: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
    },
    vehicleType: {
      type: String,
      required: true,
      enum: ["car", "motorcycle", "auto"],
    },
  },
  location: {
    ltd: {
      type: Number,
    },
    lng: {
      type: Number,
    },
  },
  socketId: {
    type: String,
  },
});

module.exports = mongoose.model("captian", CaptainSchema);
