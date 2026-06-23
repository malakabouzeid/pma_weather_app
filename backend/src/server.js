import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.resolve(currentDir, "../.env") });
dotenv.config({ path: path.resolve(currentDir, "../../.env") });

const port = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase();
  const app = createApp();

  app.listen(port, () => {
    console.log(`Weather API running on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
