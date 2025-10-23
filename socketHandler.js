const rooms = {}; // { roomId: { socketId: username } }

function handleSocketConnection(io, socket) {
  console.log("🔗 New socket connected:", socket.id);

  socket.on("join", ({ roomId, username }) => {
    socket.join(roomId);
    rooms[roomId] = rooms[roomId] || {};
    rooms[roomId][socket.id] = username || "User";

    console.log(`👤 ${username} joined room: ${roomId}`);

    const clients = getClients(roomId);
    io.to(roomId).emit("participants", clients);
  });

  socket.on("signal", ({ roomId, data, to }) => {
    if (to) {
      socket.to(to).emit("signal", {
        from: socket.id,
        username: rooms[roomId]?.[socket.id],
        data,
      });
    } else {
      socket.to(roomId).emit("signal", {
        from: socket.id,
        username: rooms[roomId]?.[socket.id],
        data,
      });
    }
  });

  socket.on("leave", (roomId) => {
    handleLeave(io, socket, roomId);
  });

  socket.on("disconnecting", () => {
    for (const roomId of socket.rooms) {
      handleLeave(io, socket, roomId);
    }
  });
}

// Helper function to get all clients in a room
function getClients(roomId) {
  return Object.entries(rooms[roomId] || {}).map(([id, name]) => ({
    id,
    username: name,
  }));
}

// Handle leave or disconnect logic
function handleLeave(io, socket, roomId) {
  if (rooms[roomId]) {
    delete rooms[roomId][socket.id];
    const clients = getClients(roomId);
    io.to(roomId).emit("participants", clients);
    console.log(`❌ Socket ${socket.id} left room ${roomId}`);
  }
}

module.exports = { handleSocketConnection };
