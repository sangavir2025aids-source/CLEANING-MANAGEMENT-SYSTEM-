const CleaningTask = require('../models/cleaningTask')
const User = require('../models/User')

async function createTask(req, res) {
  try {
    const { restroom, floor, assignedCleaner, scheduledAt, instructions } =
      req.body

    if (!restroom || !floor || !assignedCleaner || !scheduledAt) {
      return res.status(400).json({
        success: false,
        message: 'Restroom, floor, cleaner, and schedule time are required',
      })
    }
    const cleaner = await User.findById(assignedCleaner)
    if (!cleaner || cleaner.role !== 'Cleaner') {
      return res.status(400).json({
        success: false,
        message: 'Choose a valid cleaner',
      })
    }
    const task = await CleaningTask.create({
      restroom,
      floor,
      assignedCleaner: cleaner._id,
      scheduledAt,
      instructions: instructions || '',
    })
    return res.status(201).json({
      success: true,
      message: 'Cleaning task assigned',
      task,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Could not create the task',
      error: error.message,
    })
  }
}

async function getTasks(req, res) {
  try {
    let filter = {}

    if (req.user.role === 'Cleaner') {
      filter.assignedCleaner = req.user.userId
    } else if (req.user.role !== 'Admin') {
      const staffMember = await User.findById(req.user.userId)

      if (!staffMember) {
        return res.status(404).json({
          success: false,
          message: 'Staff account not found',
        })
      }

      filter.floor = staffMember.floor

      if (req.user.role === 'Supervisor') {
        filter.cleanerStatus = 'Completed'
      }
    }

    const tasks = await CleaningTask.find(filter)
      .populate('assignedCleaner', 'name email')
      .sort({ scheduledAt: 1 })

    return res.status(200).json({
      success: true,
      tasks,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Could not get the tasks',
      error: error.message,
    })
  }
}

async function updateCleanerStatus(req, res) {
  try {
    const { status, note } = req.body
    if (!['Completed', 'Not Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Choose Completed or Not Completed',
      })
    }

    const task = await CleaningTask.findById(req.params.id)

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      })
    }

    if (task.assignedCleaner.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'This task is not assigned to you',
      })
    }

    task.cleanerStatus = status
    task.cleanerNote = note || ''
    task.supervisorStatus = 'Pending'

    await task.save()

    return res.status(200).json({
      success: true,
      message: 'Task status updated',
      task,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Could not update the task',
      error: error.message,
    })
  }
}

async function inspectTask(req, res) {
  try {
    const { status, note } = req.body

    if (!['Approved', 'Reclean Required'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Choose Approved or Reclean Required',
      })
    }

    const task = await CleaningTask.findById(req.params.id)

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      })
    }

    if (task.cleanerStatus !== 'Completed') {
      return res.status(400).json({
        success: false,
        message: 'The cleaner must mark the task completed before inspection',
      })
    }

    const supervisor = await User.findById(req.user.userId)

    if (!supervisor || supervisor.floor !== task.floor) {
      return res.status(403).json({
        success: false,
        message: 'You can inspect tasks only for your assigned floor',
      })
    }

    task.supervisorStatus = status
    task.supervisorNote = note || ''

    await task.save()

    return res.status(200).json({
      success: true,
      message: 'Inspection saved',
      task,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Could not save the inspection',
      error: error.message,
    })
  }
}

module.exports = {
  createTask,
  getTasks,
  updateCleanerStatus,
  inspectTask,
}