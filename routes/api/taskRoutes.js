// 1. Import Express to create task routes
import express from "express";

// 2. Import the Task model
import Task from "../../models/Task.js";

// 3. Import the Project model to verify project ownership
import Project from "../../models/Project.js";

// 4. Import authentication middleware
import authMiddleware from "../../middleware/authMiddleware.js";

// 5. Create a router instance
const router = express.Router();

// 6. Protect all task routes
router.use(authMiddleware);

// 7. Create a task inside a project
router.post("/projects/:projectId/tasks", async (req, res) => {
  try {
    // 7.1 Find the project using the project ID from the URL
    const project = await Project.findById(req.params.projectId);

    // 7.2 Check whether the project exists
    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    // 7.3 Check whether the logged-in user owns the project
    if (project.user.toString() !== req.user._id) {
      return res.status(403).json({
        message: "You are not authorized to add tasks to this project.",
      });
    }

    // 7.4 Create a new task using the request body
    const task = new Task({
      title: req.body.title,
      description: req.body.description,
      project: project._id,
    });

    // 7.5 Save the task in MongoDB
    await task.save();

    // 7.6 Return the created task
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({
      message: "Error creating task.",
      error: error.message,
    });
  }
});

// 8. Get all tasks belonging to a project
router.get("/projects/:projectId/tasks", async (req, res) => {
  try {
    // 8.1 Find the project using the project ID from the URL
    const project = await Project.findById(req.params.projectId);

    // 8.2 Check whether the project exists
    if (!project) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    // 8.3 Check whether the logged-in user owns the project
    if (project.user.toString() !== req.user._id) {
      return res.status(403).json({
        message: "You are not authorized to view tasks for this project.",
      });
    }

    // 8.4 Find all tasks belonging to this project
    const tasks = await Task.find({ project: project._id });

    // 8.5 Return the tasks
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving tasks.",
      error: error.message,
    });
  }
});

export default router;