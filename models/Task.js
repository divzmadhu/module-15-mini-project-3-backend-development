// Import Schema and model from Mongoose
import { Schema, model } from "mongoose";

// Define the structure and validation rules for a Task document
const taskSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: ["To Do", "In Progress", "Done"],
    default: "To Do",
  },
  project: {
    type: Schema.Types.ObjectId,
    ref: "Project",
    required: true,
  },
});

// Create a Task model using the schema
const Task = model("Task", taskSchema);

// Export the model so other files can use it
export default Task;