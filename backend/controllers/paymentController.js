const Payment = require("../models/Payment");

exports.createPayment = async (req, res, next) => {
  try {
    const { courseId, amount, method } = req.body;

    if (!courseId || !amount || !method) {
      return res.status(400).json({
        success: false,
        message: "courseId, amount and method are required",
        data: null,
      });
    }

    const payment = await Payment.create({
      userId: req.user._id || req.user.id,
      courseId,
      amount,
      method,
      status: "success",
    });

    res.status(201).json({
      success: true,
      message: "Payment successful",
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};

// 👇 IS FUNCTION KO NICHE ADD KARO
exports.getAllPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find()
      .populate("userId", "name email role")
      .populate("courseId", "title category price")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Payments fetched successfully",
      data: payments,
    });
  } catch (error) {
    next(error);
  }
};
