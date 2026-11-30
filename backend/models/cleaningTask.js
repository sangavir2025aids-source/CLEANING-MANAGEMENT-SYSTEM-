const mongoose = require('mongoose')
const CleaningTask = require('../models/cleaningTask')

const cleaningTaskSchema = new mongoose.Schema(
  {
    restroom: {
      type: String,
      required: true,
      trim: true,
    },
    floor: {
      type: String,
      required: true,
    },
    assignedCleaner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    scheduledAt: {
      type: Date,
      required: true,
    },
    instructions: {
      type: String,
      default: '',
    },
    cleanerStatus: {
      type: String,
      enum: ['Assigned', 'Completed', 'Not Completed'],
      default: 'Assigned',
    },
    supervisorStatus: {
      type: String,
      enum: ['Pending', 'Approved', 'Reclean Required'],
      default: 'Pending',
    },
    cleanerNote: {
      type: String,
      default: '',
    },
    supervisorNote: {
      type: String,
      default: '',
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model('CleaningTask', cleaningTaskSchema)