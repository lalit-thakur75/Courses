const express = require('express')
const progressController = require('../controllers/progressController')
const authMiddleware = require('../middleware/authMiddleware')
const roleMiddleware = require('../middleware/roleMiddleware')

const router = express.Router()

router.get(
  '/',
  authMiddleware,
  roleMiddleware('admin', 'instructor'),
  progressController.getAllCourseProgress
)
router.put('/', authMiddleware, roleMiddleware('student'), progressController.updateProgress)
router.get('/:courseId', authMiddleware, roleMiddleware('student'), progressController.getCourseProgress)

module.exports = router
