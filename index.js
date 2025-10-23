const http = require("http");
const app = require("./app");
const { Server } = require("socket.io");
const { handleSocketConnection } = require("./socketHandler");

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

// Handle all socket connections
io.on("connection", (socket) => handleSocketConnection(io, socket));

const PORT = 3000;
server.listen(PORT, () =>
  console.log(`🚀 Signaling Server running on http://localhost:${PORT}`)
);
