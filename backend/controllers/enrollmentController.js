const Course = require('../models/Course')
const Enrollment = require('../models/Enrollment')
const Lesson = require('../models/Lesson')

const enrollInCourse = async (req, res, next) => {
  try {
    const { courseId } = req.body
    const userId = req.user._id || req.user.id

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: 'courseId is required',
        data: null,
      })
    }

    const course = await Course.findById(courseId)

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
        data: null,
      })
    }

    const alreadyEnrolled = await Enrollment.findOne({
      userId,
      courseId,
    })

    if (alreadyEnrolled) {
      return res.status(409).json({
        success: false,
        message: 'You are already enrolled in this course',
        data: alreadyEnrolled,
      })
    }

    const enrollment = await Enrollment.create({
      userId,
      courseId,
      progress: 0,
      status: 'active',
    })

    return res.status(201).json({
      success: true,
      message: 'Enrolled successfully',
      data: enrollment,
    })
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'You are already enrolled in this course',
        data: null,
      })
    }

    next(error)
  }
}

const getMyCourses = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({
      userId: req.user._id || req.user.id,
    })
      .sort({ createdAt: -1 })
      .populate('courseId')

    const courses = await Promise.all(
      enrollments.map(async (enrollment) => {
        if (!enrollment.courseId) return null

        const courseObj = enrollment.courseId.toObject()

        const lessons = await Lesson.find({
          courseId: courseObj._id,
        }).sort({ order: 1, createdAt: 1 })

        return {
          ...courseObj,
          id: courseObj._id,
          enrollmentId: enrollment._id,
          progress: enrollment.progress || 0,
          enrollmentStatus: enrollment.status,
          lessonCount: lessons.length,
          lessons,
        }
      })
    )

    return res.status(200).json({
      success: true,
      message: 'Enrolled courses fetched successfully',
      data: { courses: courses.filter(Boolean) },
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  enrollInCourse,
  getMyCourses,
}