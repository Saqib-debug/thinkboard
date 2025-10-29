import mongoose, { connect } from "mongoose" 

export const connectDB = async () =>{
try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("MONGODB CONNECTED")
   
} catch(error){
        console.log("ERROR CONNECTING TO MONGODB",error)
    }
}

// mongodb+srv:saqibmalick284522_db_user:FcrBXfYz64HEv05Q@notes.gcxtv0u.mongodb.net/?retryWrites=true&w=majority&appName=Notes