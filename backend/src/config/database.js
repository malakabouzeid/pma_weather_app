import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/weather_app";

  if (uri.includes("<db_password>")) {
    throw new Error("Replace <db_password> in backend/.env with your real MongoDB Atlas database user password.");
  }

  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log("MongoDB connected");
}
