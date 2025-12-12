
import express from "express";
import { registerUser, loginUser } from "../Controllers/userController.js";
import { validateDuplicateUser } from "../MiddleWares/MiddleWares.js";
import { body, validationResult } from "express-validator";

const userRouter = express.Router();

// ---------------- SIGNUP ----------------
userRouter.post(
    "/signup",
    [
        body("username").notEmpty().withMessage("Username is required"),
        body("email").notEmpty().withMessage("Email is required").isEmail().withMessage("Not a valid email"),
        body("password").notEmpty().withMessage("Password is required").isLength({ min: 6 }).withMessage("Password should be at least 6 characters long"),
    ],
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ msg: "Forms validation failed" });
        next();
    },
    validateDuplicateUser,
    registerUser
);

// ---------------- LOGIN ----------------
userRouter.post(
    "/login",
    [
        body("email").notEmpty().withMessage("Email is required").isEmail(),
        body("password").notEmpty().withMessage("Password is required"),
    ],
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ msg: "Forms validation failed" });
        next();
    },
    loginUser
);

export default userRouter;