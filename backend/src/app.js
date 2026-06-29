import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import notesRoutes from './routes/notes.js';
import tasksRoutes from './routes/tasks.js';
import aiRoutes from './routes/ai.js';
import groupsRoutes from './routes/groups.js';
import Group from './models/Group.js';

dotenv.config();
connectDB();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:3000', methods: ['GET', 'POST'] }
});

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '10mb' }));

// Health
app.get('/health', (_, res) => res.json({ status: 'OK', service: 'studyflow-backend' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/tasks', tasksRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/groups', groupsRoutes);

// Socket.IO for group chat
io.on('connection', (socket) => {
  socket.on('join-group', (groupId) => socket.join(groupId));

  socket.on('send-message', async ({ groupId, userId, userName, text }) => {
    const msg = { userId, userName, text, createdAt: new Date() };
    await Group.findByIdAndUpdate(groupId, { $push: { messages: msg } });
    io.to(groupId).emit('new-message', msg);
  });

  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`\n🚀 StudyFlow Backend → port ${PORT}\n`));
