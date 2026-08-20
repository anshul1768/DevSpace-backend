import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app =express();
const PORT=process.env.PORT;

app.get("/",(req,res)=>{
    res.send("Server is Up and ready to handle request");
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})