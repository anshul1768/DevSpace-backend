import express from "express";
import { login, logout, register } from "../controller/authController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router=express.Router();

router.post('/register',register);
router.post('/login',login);
router.get('/logout',authMiddleware,logout);

export default router;