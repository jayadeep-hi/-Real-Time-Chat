const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Store connected users
const users = new Map();

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // Handle user joining
  socket.on('user_join', (username) => {
    users.set(socket.id, username);
    socket.username = username;
    
    // Broadcast to all clients that a user joined
    io.emit('user_joined', {
      username: username,
      message: `${username} joined the chat`,
      timestamp: new Date().toLocaleTimeString(),
      type: 'system'
    });
    
    // Send current online users list
    io.emit('users_list', Array.from(users.values()));
    
    console.log(`${username} joined the chat`);
  });

  // Handle chat messages
  socket.on('chat_message', (messageData) => {
    const message = {
      username: socket.username || 'Anonymous',
      message: messageData.message,
      timestamp: new Date().toLocaleTimeString(),
      type: 'message'
    };
    
    // Broadcast message to all connected clients
    io.emit('chat_message', message);
    console.log(`Message from ${message.username}: ${message.message}`);
  });

  // Handle typing indicators
  socket.on('typing', (isTyping) => {
    socket.broadcast.emit('user_typing', {
      username: socket.username || 'Anonymous',
      isTyping: isTyping
    });
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    if (username) {
      users.delete(socket.id);
      
      // Broadcast to all clients that a user left
      io.emit('user_left', {
        username: username,
        message: `${username} left the chat`,
        timestamp: new Date().toLocaleTimeString(),
        type: 'system'
      });
      
      // Send updated online users list
      io.emit('users_list', Array.from(users.values()));
      
      console.log(`${username} left the chat`);
    }
    console.log('User disconnected:', socket.id);
  });
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint to get online users
app.get('/api/users', (req, res) => {
  res.json(Array.from(users.values()));
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`🚀 Chat server running on port ${PORT}`);
  console.log(`📱 Open http://localhost:${PORT} in your browser`);
});
