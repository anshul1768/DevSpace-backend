import mongoose from "mongoose";


const userSchema=mongoose.Schema({
    username:{
        type:String,
    },
    email:{
        type:String,
        required:true,
        lowercase:true,
        trim:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    isVerified:{
        type:Boolean,
        default:false,
    },
    
},{timestamps:true});



const User=mongoose.model("User",userSchema);


export default User;