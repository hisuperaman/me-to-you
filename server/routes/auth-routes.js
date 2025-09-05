import { Router } from "express";
import { login, signup, getUser } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth-middleware.js";

const router = Router()

router.post("/signup", signup)
router.post("/login", login)

router.get("/getUser", authMiddleware, getUser)

export default router