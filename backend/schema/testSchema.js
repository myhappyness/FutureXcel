import mongoose from "mongoose";

// Schema defining the structure of 'test' collection
const testSchema = new mongoose.Schema({
  data: {
    type: String,
    required: true, 
  },
});

// Create model for MongoDB collection 'tests'
const testModel = mongoose.model("test", testSchema);

export default testModel;
