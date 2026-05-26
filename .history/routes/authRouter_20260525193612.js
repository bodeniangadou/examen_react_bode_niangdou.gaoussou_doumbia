import express from "express";
import AuthController from "../controllers/AuthController.js";

const authRouter = express.Router();
const authController = new AuthController();

authRouter.post("/auth/signup", authController.signUp);
authRouter.post("/auth/login", authController.signIn);
authRouter.put("/auth/profil/:id", authController.updateProfil);
authRouter.post('/password-forgot', authController.motDePasseOublie)
export default authRouter;