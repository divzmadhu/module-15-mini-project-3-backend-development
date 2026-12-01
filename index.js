// 1. Load environment variables from .env
import "dotenv/config";

// 2. Import Express to create the server
import express from "express";

// 3. Import the MongoDB connection function
import connectDB from "./config/db.js";

// 3.1 Import user routes
import userRoutes from "./routes/api/userRoutes.js";

// 3.2 Import project routes
import projectRoutes from "./routes/api/projectRoutes.js";

// 3.3 Import task routes
import taskRoutes from "./routes/api/taskRoutes.js";

// 4. Create an Express application
const app = express();

// 5. Allow Express to read JSON data from incoming requests
app.use(express.json());

// 5.1 Mount user routes
app.use("/api/users", userRoutes);

// 5.2 Mount project routes
app.use("/api/projects", projectRoutes);

// 5.3 Mount task routes
app.use("/api", taskRoutes);

// 6. Define the port using environment variables
const PORT = process.env.PORT || 3000;

// 7. Create an asynchronous function to start the server
const startServer = async () => {
    try {
        // 7.1 Connect to MongoDB
        await connectDB();

        // 7.2 Start the Express server after successful database connection
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        // 7.3 Handle server startup errors
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

// 8. Call the function to start the application
startServer();