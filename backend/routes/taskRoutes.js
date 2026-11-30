const express = require('express')
const router = express.Router()

const {
  createTask,
  getTasks,
  updateCleanerStatus,
  inspectTask,
} = require('../controllers/taskController')

const {
  verifyToken,
  allowRoles,
} = require('../middleware/authMiddleware')

router.post('/', verifyToken, allowRoles('Admin'), createTask)

router.get(
  '/',
  verifyToken,
  allowRoles('Admin', 'Cleaner', 'Supervisor', 'Floor Faculty'),
  getTasks,
)

router.patch(
  '/:id/cleaner-status',
  verifyToken,
  allowRoles('Cleaner'),
  updateCleanerStatus,
)

router.patch(
  '/:id/inspection',
  verifyToken,
  allowRoles('Supervisor'),
  inspectTask,
)

module.exports = router