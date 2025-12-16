import mongoose from "mongoose";

const createConnection=async()=>{
  try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✔ MongoDB successfully connected")
  }catch(error){
    console.error("❌MongoDB not connected")
    process.exit(1)
  }
}

export default createConnection