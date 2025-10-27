import mongoose from "mongoose";

const MONGODB_URI: string = process.env.DATABASE_URL!;

if (!MONGODB_URI) throw new Error("❌ MONGODB_URI not defined");

export default async function connectDB(): Promise<void> {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw new Error("Failed to connect to MongoDB"); // rethrow the error to be handled by the caller
  }
}
