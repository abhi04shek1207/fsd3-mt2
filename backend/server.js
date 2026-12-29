import "dotenv/config";
import app from "./app.js";
import connect from "./config/db.js";
import mongoose from "mongoose";

try {
  await connect();
} catch (error) {
  console.error("MongoDB connection failed:", error.name);
  if (process.env.RENDER !== "true" || process.env.REQUIRE_ATLAS === "true")
    process.exit(1);
  await mongoose.disconnect();
  const { startDemo } = await import("./config/demo.js");
  await startDemo();
  app.locals.demo = true;
  console.log("Temporary MongoDB demo mode");
}
app.listen(process.env.PORT || 5000, () => console.log("Campus Loop ready"));
