import express from "express";
import AuthController from "../controllers/AuthController.js";

const authRouter = express.Router();
const authController = new AuthController();

authRouter.post("/auth/signup", authController.signUp);
authRouter.post("/auth/login", authController.signIn);
export default authRouter;