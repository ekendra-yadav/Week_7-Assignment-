
const express = require("express");

const {
  createTask,
  getTasks,
  getTaskById,
  patchTask,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const router = express.Router();

// Create and retrieve all tasks
router.route("/")
  .post(createTask)
  .get(getTasks);

// Retrieve, partially update, completely update, and delete a task
router.route("/:id")
  .get(getTaskById)
  .patch(patchTask)
  .put(updateTask)
  .delete(deleteTask);

module.exports = router;
