import express from "express";
import connectDB from "./src/config/dbConfig.js";
import dotenv from "dotenv";
import authRouter from "./src/routes/authRoutes.js";
import meetRouter from "./src/routes/meetRoute.js";
dotenv.config();
import cors from "cors";
import cookieParser from "cookie-parser";
const app =express();
const PORT=process.env.PORT;

//middlewares.

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}))
app.use(cookieParser());

app.get("/",(req,res)=>{
    res.send("Server is Up and ready to handle request");
})


app.use('/api/auth',authRouter);
app.use("/api/meet",meetRouter);
app.listen(PORT,async()=>{
    await connectDB();
    console.log(`Server is running on port ${PORT}`)
})