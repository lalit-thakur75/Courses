const express = require('express')
const lessonController = require('../controllers/lessonController')
const authMiddleware = require('../middleware/authMiddleware')
const roleMiddleware = require('../middleware/roleMiddleware')

const router = express.Router()

router.get('/course/:courseId', lessonController.getLessonsByCourse)
router.post('/', authMiddleware, roleMiddleware('instructor', 'admin'), lessonController.createLesson)
router.put('/:id', authMiddleware, roleMiddleware('instructor', 'admin'), lessonController.updateLesson)
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('instructor', 'admin'),
  lessonController.deleteLesson,
)

module.exports = router
