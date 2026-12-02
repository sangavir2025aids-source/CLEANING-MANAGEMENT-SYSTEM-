const express = require("express");
const router = express.Router();

const {
  assignTask,
  getTasks,
  updateCleanerStatus,
} = require("../controller/taskController");

router.post("/", assignTask);
router.get("/", getTasks);
router.patch("/:id/cleaner-status", updateCleanerStatus);

module.exports = router;