const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
    enum: ["Admin", "Cleaner", "Supervisor", "Floor Faculty"],
  },
  floor: {
    type: String,
    default: "",
  },
    password: {
    type: String,
    default: "",
  },
  staffNumber: {
  type: String,
  unique: true,
  sparse: true,
  trim: true,
},
});

const User = mongoose.model("User", userSchema);

module.exports = User;