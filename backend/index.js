import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// LOADING ENVIORNMENTAL VARIABLES
dotenv.config();

// CONFIGURING ENVIORNMENTAL VARIABLES
const PORT = process.env.PORT || 8000;
const DB_URL=process.env.DB_URL || "mongodb://localhost:27017/weekTwo";



// SETTING UP SERVER
const server = express();
server.use(express.json());
server.use(cors({ origin: "*" }));

// CONNECTING TO DATA_BASE
import connectDB from "./connectDB.js";
const connection = connectDB(DB_URL);
console.log(connection);

// REGESTER ROUTES
import userRouter from "./Router/userRouter.js";
server.use("/user", userRouter);

// STARTING SERVER
server.listen(PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
