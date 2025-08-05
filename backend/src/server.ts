import express from 'express';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import { router as submissions } from './routes/submissions';
import { redisClient } from './common';
import dotenv from 'dotenv';
import cors from 'cors';
dotenv.config();
const app = express();
app.use(cors({ origin: "*" }));
const server = http.createServer(app);
const io = new IOServer(server, { cors: { origin: '*' } });

app.use(express.json());
app.use('/api/submissions', submissions);

redisClient.on('connect', () => console.log('Redis connected'));

io.on('connection', socket => {
  console.log('Client connected', socket.id);
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server on ${PORT}`));

