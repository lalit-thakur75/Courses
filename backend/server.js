const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDB, getDbState } = require("./config/db");

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ success: true, message: "LMS Backend Running", data: null });
});

app.get("/api/health", (req, res) => {
  const db = getDbState();
  res.json({
    success: true,
    message: "API healthy",
    data: {
      db: {
        isConnected: db.isConnected,
        readyState: db.readyState,
      },
    },
  });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/lessons", require("./routes/lessonRoutes"));
app.use("/api/enroll", require("./routes/enrollmentRoutes"));
app.use("/api/progress", require("./routes/progressRoutes"));
app.use("/api/payments", require("./routes/paymentRoutes"));

const isDbConnectivityError = (err) => {
  const name = err?.name || "";
  const message = err?.message || "";

  if (name === "MongoNotConnectedError") return true;
  if (name === "MongooseServerSelectionError") return true;
  if (name === "MongoServerSelectionError") return true;
  if (/client must be connected/i.test(message)) return true;
  if (/server selection timed out/i.test(message)) return true;
  if (/econnrefused/i.test(message)) return true;
  if (/failed to connect/i.test(message)) return true;

  return false;
};

app.use((err, req, res, next) => {
  const statusCode = err?.statusCode || err?.status || 500;
  const resolvedStatusCode = isDbConnectivityError(err) ? 503 : statusCode;
  const resolvedMessage = isDbConnectivityError(err) ? "Database not connected. Please retry." : err?.message;

  return res.status(resolvedStatusCode).json({
    success: false,
    message: resolvedMessage || "Internal server error",
    data: null,
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error(error?.message || "Failed to start server");
  process.exit(1);
});

const certificateRoutes = require('./routes/certificateRoutes')

app.use('/api/certificates', certificateRoutes)