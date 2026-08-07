const app = require("./app");
const pool = require("./config/db");
const { port } = require("./config/env");

async function start() {
  await pool.query("SELECT 1");

  const server = app.listen(port, () => {
    console.log(`API is running at http://localhost:${port}`);
  });

  async function shutdown(signal) {
    console.log(`${signal} received, shutting down`);
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  }

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

start().catch((error) => {
  console.error("Failed to start API:", error);
  process.exit(1);
});