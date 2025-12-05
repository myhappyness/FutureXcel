import express from "express";
import { insertData, getData } from "../controllers/testcontoller.js";

const testRouter = express.Router();

// Insert new record
testRouter.post("/health", insertData);

// Fetch all records
testRouter.get("/health", getData);

export default testRouter;
