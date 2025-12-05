import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connect_db from "./db.js";
import testRouter from "./router/testRouter.js";

// Load environment variables
dotenv.config();

const server = express();

// Middleware to parse JSON
server.use(express.json());

// Enable CORS for all origins
server.use(cors({ origin: "*" }));

// Connect to MongoDB
connect_db(process.env.DB_URL);

// Register application routes
server.use(testRouter);

// Start server on port 8000
server.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
