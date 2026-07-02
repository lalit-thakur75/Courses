const express = require('express')
const courseController = require('../controllers/courseController')
const authMiddleware = require('../middleware/authMiddleware')
const roleMiddleware = require('../middleware/roleMiddleware')

const router = express.Router()

router.get('/', courseController.getCourses)
router.get('/:id', courseController.getCourseById)
router.post('/', authMiddleware, roleMiddleware('instructor', 'admin'), courseController.createCourse)
router.put('/:id', authMiddleware, roleMiddleware('instructor', 'admin'), courseController.updateCourse)
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('instructor', 'admin'),
  courseController.deleteCourse,
)

module.exports = router
