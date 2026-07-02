const express = require('express')
const enrollmentController = require('../controllers/enrollmentController')
const authMiddleware = require('../middleware/authMiddleware')
const roleMiddleware = require('../middleware/roleMiddleware')

const router = express.Router()

router.post('/', authMiddleware, roleMiddleware('student'), enrollmentController.enrollInCourse)
router.get('/my-courses', authMiddleware, roleMiddleware('student'), enrollmentController.getMyCourses)

module.exports = router
