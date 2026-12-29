import { execFileSync } from "node:child_process";
if (process.env.RENDER === "true") {
  execFileSync("sh", ["config/prepare-demo.sh"], { stdio: "inherit" });
}
