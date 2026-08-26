import mongoose from "mongoose";



const roomSchema=mongoose.Schema({
    roomId:{
        type:String,
        unique:true,
        required:true,
    },
    participants:
        [
           {
             type:mongoose.Schema.Types.ObjectId,
             ref:"User"
           }
        ],
    roomName:{
        type:String,
        required:true,
    },
    maxMembers:{
        type:Number,
        required:true,
        min:1,
        max:8,
    },
    description:{
        type:String,
        trim:true,
    }
    
},{timestamps:true});


const Room=mongoose.model("Room",roomSchema);


export default Room;