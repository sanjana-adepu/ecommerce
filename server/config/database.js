import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`DB connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("DB Error =>", error);
    process.exit(1); // exit if DB fails
  }
};

export default connectDB;