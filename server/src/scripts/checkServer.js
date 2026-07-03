import { app } from "../app.js";
import { connectDatabase } from "../config/database.js";
import { env } from "../config/env.js";
import mongoose from "mongoose";

const timeout = setTimeout(() => {
  console.error("Backend check failed: MongoDB connection timed out after 20 seconds");
  server.close();
  process.exit(1);
}, 20000);

const server = app.listen(env.PORT, async () => {
  try {
    await connectDatabase();
    const response = await fetch(`http://localhost:${env.PORT}/api/health`);
    const data = await response.json();
    console.log("Health check:", data);
  } catch (error) {
    console.error("Backend check failed:", error.message);
    process.exitCode = 1;
  } finally {
    clearTimeout(timeout);
    await mongoose.disconnect();
    server.close();
  }
});
