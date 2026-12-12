require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./config/db");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middlewares
app.use(cors());
app.use(express.json());

// Socket.IO Real-Time Engine & Presence Tracking
const onlineUsers = new Map(); // userId -> socketId

io.on("connection", (socket) => {
  console.log(`⚡ Socket connected: ${socket.id}`);

  // Register online user
  socket.on("register_user", (userId) => {
    if (userId) {
      onlineUsers.set(String(userId), socket.id);
      io.emit("online_users", Array.from(onlineUsers.keys()));
    }
  });

  // Join direct peer chat room
  socket.on("join_room", (roomId) => {
    socket.join(roomId);
  });

  // Send & receive real-time direct message
  socket.on("send_message", (messageData) => {
    const { roomId } = messageData;
    if (roomId) {
      socket.to(roomId).emit("receive_message", messageData);
    }
  });

  // Handle disconnection
  socket.on("disconnect", () => {
    for (let [userId, sId] of onlineUsers.entries()) {
      if (sId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
    io.emit("online_users", Array.from(onlineUsers.keys()));
    console.log(`🔥 Socket disconnected: ${socket.id}`);
  });
});

// Routes
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const githubRoutes = require("./routes/githubRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const blogRoutes = require("./routes/blogRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/github", githubRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api", testRoutes);

connectDB();

app.get("/", (req, res) => {
    res.json({ message: "CodeHub Backend Running 🚀" });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});