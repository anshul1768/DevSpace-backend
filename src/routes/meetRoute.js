import express from "express";
import authMiddleware from "../"

const router=express.Router();

router.get("/",authMiddleware)


export default router;