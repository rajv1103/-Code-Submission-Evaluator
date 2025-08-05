import { Worker } from 'bullmq';
import { Redis } from "ioredis";
import ioClient from 'socket.io-client';
import dotenv from 'dotenv';
dotenv.config();
const redisUrl = process.env.REDIS_URL;
const socket = ioClient(process.env.SOCKET_URL);
const worker = new Worker('submissions', async (job) => {
    await new Promise(r => setTimeout(r, 1500));
    const result = `Ran ${job.data.language}`;
    const client = new Redis(redisUrl);
    await client.connect();
    await client.hset(String(job.id), 'status', 'completed', 'result', result);
    socket.emit('status', { submissionId: job.id, status: 'completed', result });
    await client.disconnect();
}, { connection: { url: redisUrl } });
//# sourceMappingURL=worker.js.map