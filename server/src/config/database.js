import dns from "node:dns";
import mongoose from "mongoose";
import { env } from "./env.js";

export const connectDatabase = async () => {
  mongoose.set("strictQuery", true);

  if (env.MONGODB_URI.startsWith("mongodb+srv://") && env.DNS_SERVERS) {
    dns.setServers(env.DNS_SERVERS.split(",").map((server) => server.trim()));
  }

  const connection = await mongoose.connect(env.MONGODB_URI, {
    autoIndex: env.NODE_ENV !== "production",
    serverSelectionTimeoutMS: 10000
  });

  console.log(`MongoDB connected: ${connection.connection.host}`);
};
