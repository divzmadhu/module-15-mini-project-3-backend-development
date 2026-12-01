// Import Schema and model from Mongoose
import { Schema, model } from "mongoose";

// Define the structure and validation rules for a Project document
const projectSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

// Create a Project model using the schema
const Project = model("Project", projectSchema);

// Export the model so other files can use it
export default Project;