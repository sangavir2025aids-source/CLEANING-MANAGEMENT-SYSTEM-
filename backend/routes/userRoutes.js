const express = require("express");
const router = express.Router();

const {
  registerUser,
  addStaffMember,
  setStaffPassword,
  loginUser,
  getUsers,
} = require("../controller/userController");

router.post("/register", registerUser);
router.post("/staff", addStaffMember);
router.post("/set-password", setStaffPassword);
router.post("/login", loginUser);
router.get("/getUsers", getUsers);

module.exports = router;