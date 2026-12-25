import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(" Mongo is Connected");
  } catch (error) {
    console.log(error);
    console.log("mongo is not conected");
  }
};
