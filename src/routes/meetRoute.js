import express from "express";
import {authMiddleware} from "../middlewares/authMiddleware.js"
import { createRoom, joinRoom } from "../controller/meetController.js";

const router=express.Router();

router.post("/create-room",authMiddleware,createRoom);
router.post("/join-room",authMiddleware,joinRoom);

export default router;