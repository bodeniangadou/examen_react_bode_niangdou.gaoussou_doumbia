import express from "express";
import AuthController from "../controllers/AuthController.js";

const authRouter = express.Router();
const authController = new AuthController();

// Route pour l'inscription (appelée par axios.post dans React)
authRouter.post("/auth/signup", authController.signUp);

export default authRouter;