const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

// rooms object // room name: list of usernames
const rooms = {};

io.on("connection", (socket) => {
  console.log("User connected: " + socket.id);

  // CREATE ROOM
  socket.on("create-room", (data) => {
    const username = data.username;
    const room = data.room;

    if (rooms[room]) {
      socket.emit("error-msg", "Room already exists. Try joining it instead.");
      return;
    }

    rooms[room] = [username];
    socket.join(room);
    socket.username = username;
    socket.room = room;

    socket.emit("room-ready", { room: room, username: username });
    io.emit("update-rooms", Object.keys(rooms));

    console.log(username + " created room: " + room);
  });

  // JOIN ROOM
  socket.on("join-room", (data) => {
    const username = data.username;
    const room = data.room;

    if (!rooms[room]) {
      socket.emit("error-msg", "Room does not exist. Create it first.");
      return;
    }

    if (!rooms[room].includes(username)) {
      rooms[room].push(username);
    }

    socket.join(room);
    socket.username = username;
    socket.room = room;

    socket.emit("room-ready", { room: room, username: username });
    socket.to(room).emit("system-msg", username + " joined the room");
    io.to(room).emit("member-list", rooms[room]);
    io.emit("update-rooms", Object.keys(rooms));

    console.log(username + " joined room: " + room);
  });

  // REJOIN ROOM // chat.html load hone pe call hota hai
  // attach socket to room only, ddont update members list bcz it might already have the username from before, we will check that in disconnect event
  socket.on("rejoin-room", (data) => {
    const username = data.username;
    const room = data.room;

    if (!rooms[room]) {
      socket.emit("room-gone");
      return;
    }

    socket.join(room);
    socket.username = username;
    socket.room = room;

    // Debug // sirf tab add karo jab pehle se list mein na ho
    if (!rooms[room].includes(username)) {
      rooms[room].push(username);
    }

    socket.emit("member-list", rooms[room]);

    io.to(room).emit("member-list", rooms[room]);

    console.log(username + " rejoined room: " + room);
  });

  // SEND MESSAGE
  socket.on("send-msg", (data) => {
    const message = data.message;
    const username = socket.username;
    const room = socket.room;

    socket.to(room).emit("new-msg", { username: username, message: message });
    socket.emit("my-msg", { message: message });
  });

  // BROADCAST
  socket.on("broadcast-msg", (data) => {
    const message = data.message;
    const username = socket.username;
    const room = socket.room;

    io.to(room).emit("broadcast", { username: username, message: message });
    console.log("Broadcast by " + username + " in room " + room);
  });

  // GET ROOMS LIST
  socket.on("get-rooms", () => {
    socket.emit("update-rooms", Object.keys(rooms));
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    const username = socket.username;
    const room = socket.room;
    if (!room || !username) {
      console.log("Lobby user disconnected: " + socket.id);
      return;
    }

    setTimeout(function() {
      let userStillInRoom = false;
      io.sockets.sockets.forEach(function(s) {
        if (s.id !== socket.id && s.username === username && s.room === room) {
          userStillInRoom = true;
        }
      });

      if (!userStillInRoom) {
        if (rooms[room]) {
          rooms[room] = rooms[room].filter((u) => u !== username);

          if (rooms[room].length === 0) {
            delete rooms[room];
            console.log("Room deleted (empty): " + room);
          } else {
            socket.to(room).emit("system-msg", username + " left the room");
            io.to(room).emit("member-list", rooms[room]);
          }

          io.emit("update-rooms", Object.keys(rooms));
        }
      }

      console.log("User disconnected: " + username);

    }, 3000); // 3 second delay

  });
});

server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});