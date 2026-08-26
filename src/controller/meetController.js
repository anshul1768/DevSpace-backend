import response from "../utils/responseHandler.js";
import Room from "../model/RoomModel.js";
import { nanoid } from "nanoid";

const createRoom = async (req, res) => {
  try {
    const user = req.user;
    const {roomName,maxMembers,description}=req.body;
    if(!user){
        return response(res,404,"User not found",null);
    }
    if(maxMembers>8){
      return response(res,400,"Max participants limit excedded",null);
    }
    // const roomName = user.username + nanoid(8);
    const roomId=user.username+nanoid(8);
    const room = new Room({
      roomId:roomId,
      participants: [user._id],
      roomName: roomName,
      maxMembers:maxMembers,
    });
    await room.save();
    return response(res,201,"Room created successfully",room);
  } catch (error) {
    console.error(error);
    return response(res,500,"Internal Server Error",null);
  }
};



const joinRoom=async(req,res)=>{
    try {
        const user=req.user;

        const {roomId}=req.body

        if(!user){
            return response(res,404,"User not found",null);
        }

        // const roomExists=await Room.find({roomId});(returns array that's why undefined h)
        const roomExists=await Room.findOne({roomId})

        if(!roomExists){
            return response(res,404,"Room not found",null);
        }
        // console.log("roomExists",roomExists);
        // console.log("userId",user._id);
        // console.log(typeof participants);
        roomExists.participants.push(user._id);
        await roomExists.save();


        return response(res,200,"Room joined successfully",roomExists);

    } catch (error) {
        console.error(error);
        return response(res,500,"Internal Server Error",null);
    }
}

export {createRoom,joinRoom};
