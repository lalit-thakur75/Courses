const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const protect = authMiddleware.protect || authMiddleware;

const allowRoles = require("../middleware/roleMiddleware");

const {
  createPayment,
  getAllPayments,
} = require("../controllers/paymentController");

// Student payment
router.post("/", protect, createPayment);

// Admin payment history
router.get(
  "/",
  protect,
  allowRoles("admin"),
  getAllPayments
);

module.exports = router;