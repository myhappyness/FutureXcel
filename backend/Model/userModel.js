import mongoose from "mongoose";

// DEFINING SCHEMA OF COLLECTION
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    token: {
        type: String,
        default: null
    }
},
    {
        timestamps: true
    })

// CREATEATING MODEL FOR USER COLLECTION
const userModel = mongoose.model("user", userSchema);

export default userModel;