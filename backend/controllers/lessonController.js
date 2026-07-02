const Lesson = require("../models/Lesson");

exports.createLesson = async (req, res) => {
  try {
    const { courseId, title, description, videoUrl, duration, order } = req.body;

    if (!courseId || !title) {
      return res.status(400).json({
        success: false,
        message: "Course and lesson title are required",
      });
    }

    const lesson = await Lesson.create({
      courseId,
      title,
      description,
      videoUrl,
      duration,
      order,
    });

    res.status(201).json({
      success: true,
      message: "Lesson created successfully",
      data: lesson,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getLessonsByCourse = async (req, res) => {
  try {
    const lessons = await Lesson.find({
      courseId: req.params.courseId,
    }).sort({ order: 1, createdAt: 1 });

    res.json({
      success: true,
      message: "Lessons fetched successfully",
      data: lessons,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json({
      success: true,
      message: "Lesson updated successfully",
      data: lesson,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteLesson = async (req, res) => {
  try {
    await Lesson.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Lesson deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};