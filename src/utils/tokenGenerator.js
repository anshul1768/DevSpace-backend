import jwt from "jsonwebtoken";

const generateToken=async(user)=>{
    const token=await jwt.sign(

        {userId:user._id},
        process.env.TOKEN_SECRET,
        {expiresIn:"7d"}
    )

    return token;
}

export default generateToken;