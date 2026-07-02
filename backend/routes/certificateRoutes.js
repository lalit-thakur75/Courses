const express = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const roleMiddleware = require('../middleware/roleMiddleware')
const certificateController = require('../controllers/certificateController')

const router = express.Router()

router.get(
  '/:courseId',
  authMiddleware,
  roleMiddleware('student'),
  certificateController.downloadCertificate
)

module.exports = router