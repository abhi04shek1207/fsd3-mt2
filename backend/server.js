import "dotenv/config";
import app from "./app.js";
import connect from "./config/db.js";
try {
  await connect();
  app.listen(process.env.PORT || 5000, () => console.log("Campus Loop ready"));
} catch {
  console.error("Check MONGODB_URI and database network access.");
  process.exit(1);
}
