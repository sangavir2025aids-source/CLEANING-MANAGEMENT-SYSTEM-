const User = require("../models/user");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: cleanEmail });

    if (!user || user.role === "Admin") {
      return res.status(404).json({
        success: false,
        message: "Ask the Admin to add your staff profile first",
      });
    }

    if (user.name.trim().toLowerCase() !== name.trim().toLowerCase()) {
      return res.status(400).json({
        success: false,
        message: "The name does not match the staff profile",
      });
    }

    if (user.password) {
      return res.status(409).json({
        success: false,
        message: "This staff account is already registered",
      });
    }

    user.password = await bcrypt.hash(password, 10);
    user.passwordSetupCode = "";
    user.passwordSetupExpires = null;

    await user.save();

    return res.status(201).json({
      success: true,
      message: "Registration successful. You can now log in.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        floor: user.floor,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message,
    });
  }
};
const addStaffMember = async (req, res) => {
  try {
    const { name, email, role, floor } = req.body || {};

    if (!name || !email || !role || !floor) {
      return res.status(400).json({
        success: false,
        message: "Name, email, role, and floor are required",
      });
    }

    if (role === "Admin") {
      return res.status(400).json({
        success: false,
        message: "This form is for staff accounts",
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: cleanEmail });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
    }

    const data = new User({
      name: name.trim(),
      email: cleanEmail,
      password: "",
      role,
      floor,
    });

    await data.save();

    return res.status(201).json({
      success: true,
      message: "Staff profile added. The staff member can now register using this name and email.",
      data: {
        id: data._id,
        name: data.name,
        email: data.email,
        role: data.role,
        floor: data.floor,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not add staff member",
      error: error.message,
    });
  }
};
const setStaffPassword = async (req, res) => {
  try {
    const { email, setupCode, password } = req.body || {};

    if (!email || !setupCode || !password) {
      return res.status(400).json({
        success: false,
        message: "Email, setup code, and password are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: cleanEmail,
      password: "",
      passwordSetupCode: setupCode.trim().toUpperCase(),
      passwordSetupExpires: { $gt: new Date() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired setup code",
      });
    }

    user.password = await bcrypt.hash(password, 10);
    user.passwordSetupCode = "";
    user.passwordSetupExpires = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password set successfully. You can now log in.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not set password",
      error: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: cleanEmail });

    if (!user || !user.password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const passwordIsCorrect = await bcrypt.compare(password, user.password);

    if (!passwordIsCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        floor: user.floor,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "Admin" } }).select(
      "-password -passwordSetupCode -passwordSetupExpires"
    );

    return res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not get staff members",
      error: error.message,
    });
  }
};

module.exports = {
  registerUser,
  addStaffMember,
  setStaffPassword,
  loginUser,
  getUsers,
};