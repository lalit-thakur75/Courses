const Course = require('../models/Course')
const Enrollment = require('../models/Enrollment')
const Lesson = require('../models/Lesson')

const enrichCourse = async (course) => {
  const [lessons, enrollmentCount] = await Promise.all([
    Lesson.find({ courseId: course._id }).sort({ order: 1, createdAt: 1 }),
    Enrollment.countDocuments({ courseId: course._id }),
  ])

  return {
    ...course.toObject(),
    id: course._id,
    instructor: course.instructorId
      ? {
          _id: course.instructorId._id,
          id: course.instructorId._id,
          name: course.instructorId.name,
          email: course.instructorId.email,
          role: course.instructorId.role,
        }
      : null,
    lessonCount: lessons.length,
    lessons,
    enrollmentCount,
  }
}

const getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find()
      .populate('instructorId', 'name email role')
      .sort({ createdAt: -1 })

    const enrichedCourses = await Promise.all(courses.map((course) => enrichCourse(course)))

    return res.status(200).json({
      success: true,
      message: 'Courses fetched successfully',
      data: enrichedCourses,
    })
  } catch (error) {
    next(error)
  }
}

const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate('instructorId', 'name email role')

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
        data: null,
      })
    }

    const enrichedCourse = await enrichCourse(course)

    return res.status(200).json({
      success: true,
      message: 'Course fetched successfully',
      data: enrichedCourse,
    })
  } catch (error) {
    next(error)
  }
}

const createCourse = async (req, res, next) => {
  try {
    const { title, description, category, price, thumbnail, level, duration } = req.body

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required',
        data: null,
      })
    }

    const course = await Course.create({
      title,
      description,
      category,
      price,
      thumbnail,
      level,
      duration,
      instructorId: req.user._id,
    })

    return res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: course,
    })
  } catch (error) {
    next(error)
  }
}

const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
        data: null,
      })
    }

    if (req.user.role !== 'admin' && course.instructorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to update this course',
        data: null,
      })
    }

    const updates = { ...req.body }
    delete updates.instructorId

    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    })

    return res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      data: updatedCourse,
    })
  } catch (error) {
    next(error)
  }
}

const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
        data: null,
      })
    }

    if (req.user.role !== 'admin' && course.instructorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to delete this course',
        data: null,
      })
    }

    await course.deleteOne()

    return res.status(200).json({
      success: true,
      message: 'Course deleted successfully',
      data: null,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
}
