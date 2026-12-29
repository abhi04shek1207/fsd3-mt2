import mongoose from "mongoose";
export default function connect() {
  const uri =
    process.env.MONGODB_URI ||
    (process.env.NODE_ENV !== "production" &&
      process.env.RENDER !== "true" &&
      "mongodb://127.0.0.1:27017");
  if (!uri) throw new Error("Missing MongoDB URI");
  return mongoose.connect(uri, {
    dbName: "CampusLostFoundDB",
    serverSelectionTimeoutMS: 8000,
  });
}
