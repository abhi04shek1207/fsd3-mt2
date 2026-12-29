import "dotenv/config";
import app from "./app.js";
import connect from "./config/db.js";

try {
  await connect();
} catch (error) {
  console.error("MongoDB connection failed:", error.name);
  process.exit(1);
}
app.listen(process.env.PORT || 5000, () => console.log("Campus Loop ready"));
