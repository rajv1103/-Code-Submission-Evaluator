import Redis from 'ioredis';
import { Queue } from 'bullmq';
import dotenv from 'dotenv';

dotenv.config();

export const redisClient = new Redis(process.env.REDIS_URL as string);
export const submissionQueue = new Queue('submissions', {
  connection: { url: process.env.REDIS_URL }
});
