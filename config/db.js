import mongoose from "mongoose";

// Connects to MongoDB. server.js awaits this BEFORE starting the server.
export async function connectDB() {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/storeApi";
  await mongoose.connect(uri);
  console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
}
