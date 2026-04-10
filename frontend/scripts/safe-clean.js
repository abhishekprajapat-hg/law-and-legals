const fs = require("fs");
const path = require("path");
const net = require("net");

const DEV_PORT = 3000;

const isPortInUse = (port) =>
  new Promise((resolve) => {
    const socket = net.createConnection({ port, host: "127.0.0.1" });

    socket.on("connect", () => {
      socket.destroy();
      resolve(true);
    });

    socket.on("error", () => {
      resolve(false);
    });
  });

const clearBuildCache = () => {
  const cacheTargets = [".next", ".turbo"];

  for (const target of cacheTargets) {
    fs.rmSync(path.join(process.cwd(), target), {
      recursive: true,
      force: true
    });
  }
};

const run = async () => {
  const portBusy = await isPortInUse(DEV_PORT);

  if (portBusy) {
    console.error(
      `Port ${DEV_PORT} is already in use. Stop the existing frontend server before running a cache reset.`
    );
    process.exit(1);
  }

  clearBuildCache();
  console.log("Cleared frontend build caches (.next, .turbo).");
};

run().catch((error) => {
  console.error("Failed to clear frontend caches safely.", error);
  process.exit(1);
});
