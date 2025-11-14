const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/UberClone");

const userSchema = mongoose.Schema({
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

  socketId: {
    type: String,
  },
});

module.exports = mongoose.model("user", userSchema);
