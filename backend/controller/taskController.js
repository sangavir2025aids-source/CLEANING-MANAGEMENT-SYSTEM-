const CleaningTask = require("../models/cleaningTask");
const User = require("../models/user");

const assignTask = async (req, res) => {
  try {
    const {
      restroom,
      floor,
      assignedCleaner,
      scheduledAt,
      instructions,
    } = req.body || {};

    if (!restroom || !floor || !assignedCleaner || !scheduledAt) {
      return res.status(400).json({
        success: false,
        message: "Restroom, floor, cleaner, and schedule are required",
      });
    }

    const cleaner = await User.findById(assignedCleaner);

    if (!cleaner || cleaner.role !== "Cleaner") {
      return res.status(400).json({
        success: false,
        message: "Please select a valid cleaner",
      });
    }

    const data = new CleaningTask({
      restroom,
      floor,
      assignedCleaner,
      scheduledAt,
      instructions,
    });

    await data.save();

    return res.status(201).json({
      success: true,
      message: "Cleaning task assigned",
      task: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not assign the task",
      error: error.message,
    });
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await CleaningTask.find().populate(
      "assignedCleaner",
      "name email role floor"
    );

    return res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not get tasks",
      error: error.message,
    });
  }
};

const updateCleanerStatus = async (req, res) => {
  try {
    const { cleanerStatus, cleanerNote } = req.body || {};

    if (!["Completed", "Not Completed"].includes(cleanerStatus)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Completed or Not Completed",
      });
    }

    const task = await CleaningTask.findByIdAndUpdate(
      req.params.id,
      {
        cleanerStatus,
        cleanerNote: cleanerNote || "",
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Cleaner status updated",
      task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not update cleaner status",
      error: error.message,
    });
  }
};

module.exports = {
  assignTask,
  getTasks,
  updateCleanerStatus,
};