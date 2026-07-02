const PDFDocument = require('pdfkit')
const Enrollment = require('../models/Enrollment')

const downloadCertificate = async (req, res, next) => {
  try {
    const { courseId } = req.params

    const enrollment = await Enrollment.findOne({
      userId: req.user._id,
      courseId,
    })
      .populate('userId', 'name email')
      .populate('courseId', 'title')

    if (!enrollment) {
      return res.status(404).json({ success: false, message: 'Enrollment not found' })
    }

    if ((enrollment.progress || 0) < 100) {
      return res.status(403).json({
        success: false,
        message: 'Complete the course to download certificate',
      })
    }

    const doc = new PDFDocument({ size: 'A4', layout: 'landscape' })

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=certificate-${courseId}.pdf`
    )

    doc.pipe(res)

    doc.fontSize(34).text('Certificate of Completion', { align: 'center' })
    doc.moveDown(2)
    doc.fontSize(18).text('This certificate is proudly presented to', { align: 'center' })
    doc.moveDown()
    doc.fontSize(30).text(enrollment.userId.name, { align: 'center' })
    doc.moveDown()
    doc.fontSize(18).text('for successfully completing the course', { align: 'center' })
    doc.moveDown()
    doc.fontSize(26).text(enrollment.courseId.title, { align: 'center' })
    doc.moveDown(2)
    doc.fontSize(14).text(`Date: ${new Date().toLocaleDateString()}`, { align: 'center' })

    doc.end()
  } catch (error) {
    next(error)
  }
}

module.exports = { downloadCertificate }