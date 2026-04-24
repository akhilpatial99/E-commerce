import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectToMongo = async () => {
  try {
    console.log("MONGO URI:", process.env.MONGODB_URI); 
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully ");
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
  }
};

export default connectToMongo;
