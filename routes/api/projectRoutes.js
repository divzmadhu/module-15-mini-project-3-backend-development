// 1. Import Express to create project routes
import express from "express";

// 2. Import the Project model to interact with MongoDB
import Project from "../../models/Project.js";

// 3. Import authentication middleware to protect project routes
import authMiddleware from "../../middleware/authMiddleware.js";

// 4. Create a router instance
const router = express.Router();

// 5. Protect all project routes
router.use(authMiddleware);

// 6. POST /api/projects - Create a new project
router.post("/", async (req, res) => {
    try {
        // 6.1 Extract project details from the request body
        const { name, description } = req.body;

        // 6.2 Create a new project linked to the logged-in user
        const newProject = new Project({
            name,
            description,
            user: req.user._id
        });

        // 6.3 Save the project to MongoDB
        await newProject.save();

        // 6.4 Return the newly created project
        res.status(201).json({
            message: "Project created successfully!",
            project: newProject
        });

    } catch (error) {
        // 6.5 Handle project creation errors
        res.status(500).json({
            message: "Project creation failed.",
            error: error.message
        });
    }
});

// 7. GET /api/projects - Get all projects belonging to the logged-in user
router.get("/", async (req, res) => {
    try {
        // 7.1 Find projects created by the logged-in user
        const projects = await Project.find({ user: req.user._id });

        // 7.2 Return the user's projects
        res.status(200).json({
            message: "Projects retrieved successfully!",
            projects
        });

    } catch (error) {
        // 7.3 Handle errors while retrieving projects
        res.status(500).json({
            message: "Failed to retrieve projects.",
            error: error.message
        });
    }
});

// 8. GET /api/projects/:id - Get one project by ID
router.get("/:id", async (req, res) => {
    try {
        // 8.1 Find the project using its ID
        const project = await Project.findById(req.params.id);

        // 8.2 Check whether the project exists
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // 8.3 Check whether the logged-in user owns the project
        if (project.user.toString() !== req.user._id) {
            return res.status(403).json({
                message: "You are not authorized to access this project."
            });
        }

        // 8.4 Return the project
        res.status(200).json({
            message: "Project retrieved successfully!",
            project
        });

    } catch (error) {
        // 8.5 Handle errors while retrieving the project
        res.status(500).json({
            message: "Failed to retrieve project.",
            error: error.message
        });
    }
});

// 9. PUT /api/projects/:id - Update a project
router.put("/:id", async (req, res) => {
    try {
        // 9.1 Find the project using its ID
        const project = await Project.findById(req.params.id);

        // 9.2 Check whether the project exists
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // 9.3 Check whether the logged-in user owns the project
        if (project.user.toString() !== req.user._id) {
            return res.status(403).json({
                message: "You are not authorized to update this project."
            });
        }

        // 9.4 Update the project details
        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                description: req.body.description
            },
            { new: true, runValidators: true }
        );

        // 9.5 Return the updated project
        res.status(200).json({
            message: "Project updated successfully!",
            project: updatedProject
        });

    } catch (error) {
        // 9.6 Handle project update errors
        res.status(500).json({
            message: "Project update failed.",
            error: error.message
        });
    }
});

// 10. DELETE /api/projects/:id - Delete a project
router.delete("/:id", async (req, res) => {
    try {
        // 10.1 Find the project using its ID
        const project = await Project.findById(req.params.id);

        // 10.2 Check whether the project exists
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // 10.3 Check whether the logged-in user owns the project
        if (project.user.toString() !== req.user._id) {
            return res.status(403).json({
                message: "You are not authorized to delete this project."
            });
        }

        // 10.4 Delete the project from MongoDB
        await Project.findByIdAndDelete(req.params.id);

        // 10.5 Return a success response
        res.status(200).json({
            message: "Project deleted successfully!"
        });

    } catch (error) {
        // 10.6 Handle project deletion errors
        res.status(500).json({
            message: "Project deletion failed.",
            error: error.message
        });
    }
});

// 11. Export the router to use it in index.js
export default router;