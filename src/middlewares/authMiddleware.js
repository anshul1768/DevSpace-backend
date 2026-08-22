import User from "../model/UserModel.js";
import response from "../utils/responseHandler.js";
import jwt from "jsonwebtoken";
const authMiddleware=async(req,res,next)=>{
    const token=req.cookies.token;
    
    if(!token){
        return response(res,401,"Unauthorized access/User",null);
    }

    //if token

    const decoded=jwt.verify(token,process.env.TOKEN_SECRET);

    const userId=decoded.userId;

    const user=await User.findById(userId);

    if(!user){
        return response(res,404,"User not found register",null);
    }

    req.user=user;
    next();
}

export {authMiddleware};