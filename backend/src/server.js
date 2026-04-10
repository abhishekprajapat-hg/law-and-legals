import http from "http";
import env from "./config/env.js";
import { connectDatabase } from "./config/db.js";
import { createApp } from "./app.js";
import { ensureAdminUser } from "./services/bootstrapService.js";
import { initializeSocket } from "./services/socketService.js";

const startServer = async () => {
  await connectDatabase();
  await ensureAdminUser();

  const app = createApp();
  const server = http.createServer(app);
  initializeSocket(server);

  server.listen(env.port, () => {
    console.log(`Backend server running on port ${env.port}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
