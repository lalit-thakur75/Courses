const Enrollment = require('../models/Enrollment')
const Lesson = require('../models/Lesson')
const Progress = require('../models/Progress')
const Course = require('../models/Course')
const computeCourseProgressPercentage = async ({ userId, courseId }) => {
  const [totalLessons, completedLessons] = await Promise.all([
    Lesson.countDocuments({ courseId }),
    Progress.countDocuments({ userId, courseId, isCompleted: true }),
  ])

  if (!totalLessons) return 0

  return Math.round((completedLessons / totalLessons) * 100)
}

const updateProgress = async (req, res, next) => {
  try {
    const { courseId, lessonId, isCompleted, progress } = req.body

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: 'courseId is required',
        data: null,
      })
    }

    const enrollment = await Enrollment.findOne({
      userId: req.user._id,
      courseId,
    })

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found for this course',
        data: null,
      })
    }

    if (!lessonId) {
      const normalizedProgress = Number(progress)

      if (!Number.isFinite(normalizedProgress)) {
        return res.status(400).json({
          success: false,
          message: 'lessonId or numeric progress is required',
          data: null,
        })
      }

      const percentage = Math.min(100, Math.max(0, Math.round(normalizedProgress)))

      enrollment.progress = percentage
      enrollment.status = percentage >= 100 ? 'completed' : 'active'
      await enrollment.save()

      return res.status(200).json({
        success: true,
        message: 'Progress updated successfully',
        data: { progress: null, percentage },
      })
    }

    const lesson = await Lesson.findById(lessonId)

    if (!lesson || lesson.courseId.toString() !== courseId.toString()) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found for this course',
        data: null,
      })
    }

    const progressDoc = await Progress.findOneAndUpdate(
      { userId: req.user._id, courseId, lessonId },
      {
        isCompleted: typeof isCompleted === 'boolean' ? isCompleted : true,
        watchedAt: new Date(),
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    )

    const percentage = await computeCourseProgressPercentage({
      userId: req.user._id,
      courseId,
    })

    enrollment.progress = percentage
    enrollment.status = percentage >= 100 ? 'completed' : 'active'
    await enrollment.save()

    return res.status(200).json({
      success: true,
      message: 'Progress updated successfully',
      data: { progress: progressDoc, percentage },
    })
  } catch (error) {
    next(error)
  }
}

const getCourseProgress = async (req, res, next) => {
  try {
    const { courseId } = req.params

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: 'courseId is required',
        data: null,
      })
    }

    const progress = await Progress.find({
      userId: req.user._id,
      courseId,
    }).populate('lessonId')

    const percentage = await computeCourseProgressPercentage({
      userId: req.user._id,
      courseId,
    })

    return res.status(200).json({
      success: true,
      message: 'Course progress fetched successfully',
      data: { progress, percentage },
    })
  } catch (error) {
    next(error)
  }
}

const getAllCourseProgress = async (req, res, next) => {
  try {
    let filter = {}

    if (req.user.role === 'instructor') {
      const instructorCourses = await Course.find({
        instructorId: req.user._id,
      }).select('_id')

      filter.courseId = {
        $in: instructorCourses.map((course) => course._id),
      }
    }

    const enrollments = await Enrollment.find(filter)
      .populate('userId', 'name email role')
      .populate('courseId', 'title instructorId')

    const data = enrollments.map((item) => ({
      _id: item._id,
      student: item.userId,
      course: item.courseId,
      progress: item.progress || 0,
      status: item.status,
      enrolledAt: item.enrolledAt,
    }))

    return res.status(200).json({
      success: true,
      message: 'All students progress fetched successfully',
      data,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  updateProgress,
  getCourseProgress,
  getAllCourseProgress,
}