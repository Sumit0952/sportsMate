require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const itemsRouter = require('./routes/items');
app.use('/api/items', itemsRouter);
const authRouter = require('./routes/auth');
app.use('/api/auth', authRouter);
const profileRouter = require('./routes/profile');
app.use('/api/profile', profileRouter);
const usersRouter = require('./routes/users');
app.use('/api/users', usersRouter);

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

async function start() {
  if (!MONGO_URI) {
    console.error('MONGO_URI not set in environment. Exiting.');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI, { family: 4 });
    console.log('Connected to MongoDB');

    // create http server and attach socket.io
    const http = require('http');
    const server = http.createServer(app);
    const { Server } = require('socket.io');
    const io = new Server(server, { cors: { origin: '*' } });

    // simple in-memory map of userId -> socket.id (one socket per user for simplicity)
    const online = new Map();

    const jwt = require('jsonwebtoken');
    const JWT_SECRET = process.env.JWT_SECRET || 'change_me';

    io.use((socket, next) => {
      const token = socket.handshake.auth && socket.handshake.auth.token;
      if (!token) return next(new Error('Authentication error'));
      try {
        const payload = jwt.verify(token, JWT_SECRET);
        socket.userId = payload.id;
        return next();
      } catch (err) {
        return next(new Error('Authentication error'));
      }
    });

    io.on('connection', (socket) => {
      console.log('socket connected', socket.userId, socket.id);
      online.set(socket.userId.toString(), socket.id);

      // join a room named by userId to facilitate multi-device later
      socket.join(`user:${socket.userId}`);

      socket.on('private_message', ({ toUserId, content }) => {
        const targetSocketId = online.get(toUserId.toString());
        if (targetSocketId) {
          io.to(targetSocketId).emit('private_message', { fromUserId: socket.userId, content });
        }
      });

      socket.on('disconnect', () => {
        online.delete(socket.userId.toString());
        console.log('socket disconnected', socket.userId);
      });
    });

    // HTTP helper to send a private message via socket (so Postman/HTTP can trigger socket messages)
    const authMiddleware = require('./middleware/auth');
    app.post('/api/messages/send', authMiddleware, (req, res) => {
      const { toUserId, content } = req.body;
      if (!toUserId || !content) return res.status(400).json({ error: 'toUserId and content required' });
      const targetSocketId = online.get(toUserId.toString());
      if (targetSocketId) {
        io.to(targetSocketId).emit('private_message', { fromUserId: req.userId, content });
        return res.json({ sent: true });
      } else {
        return res.json({ sent: false, reason: 'user_offline' });
      }
    });

    server.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  }
}

start();

module.exports = app;
