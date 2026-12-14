
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/database");
const taskRoutes = require("./routes/taskRoutes");

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await connectDB();

    // HOME ROUTE
    app.get("/", (req, res) => {
      res.status(200).json({
        success: true,
        message: "MongoDB Connected + Server Running"
      });
    });

    // TASK ROUTES
    app.use("/api/tasks", taskRoutes);

    // TEST INTERNAL SERVER ERROR
    app.get("/api/test-error", (req, res, next) => {
      const error = new Error("Test internal server error");
      next(error);
    });

    // GLOBAL ERROR HANDLER
    app.use((err, req, res, next) => {
      console.error(err.stack);

      res.status(500).json({
        success: false,
        message: "Internal Server Error"
      });
    });

    // 404 NOT FOUND HANDLER
    app.use((req, res) => {
      res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} does not exist.`
      });
    });

    // Start server
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Unable to start the application:", error.message);
    process.exit(1);
  }
};

startServer();
