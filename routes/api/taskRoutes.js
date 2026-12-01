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

// 9. Update a task
router.put("/tasks/:taskId", async (req, res) => {
  try {
    // 9.1 Find the task using the task ID from the URL
    const task = await Task.findById(req.params.taskId);

    // 9.2 Check whether the task exists
    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    // 9.3 Find the project to which the task belongs
    const project = await Project.findById(task.project);

    // 9.4 Check whether the logged-in user owns the project
    if (!project || project.user.toString() !== req.user._id) {
      return res.status(403).json({
        message: "You are not authorized to update this task.",
      });
    }

    // 9.5 Update the task fields
    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    task.status = req.body.status ?? task.status;

    // 9.6 Save the updated task
    await task.save();

    // 9.7 Return the updated task
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({
      message: "Error updating task.",
      error: error.message,
    });
  }
});

// 10. Delete a task
router.delete("/tasks/:taskId", async (req, res) => {
  try {
    // 10.1 Find the task using the task ID from the URL
    const task = await Task.findById(req.params.taskId);

    // 10.2 Check whether the task exists
    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    // 10.3 Find the project to which the task belongs
    const project = await Project.findById(task.project);

    // 10.4 Check whether the logged-in user owns the project
    if (!project || project.user.toString() !== req.user._id) {
      return res.status(403).json({
        message: "You are not authorized to delete this task.",
      });
    }

    // 10.5 Delete the task from MongoDB
    await Task.findByIdAndDelete(req.params.taskId);

    // 10.6 Return a success message
    res.status(200).json({
      message: "Task deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting task.",
      error: error.message,
    });
  }
});

export default router;