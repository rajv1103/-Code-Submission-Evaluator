import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { redisClient, submissionQueue } from '../common';

export const router = Router();

router.post('/', async (req, res) => {
  const { problemId, code, language } = req.body;
  const submissionId = uuid();
  await submissionQueue.add(submissionId, { submissionId, problemId, code, language });
  await redisClient.hset(submissionId, 'status', 'queued');
  res.status(202).json({ submissionId });
});

router.get('/:id', async (req, res) => {
  const data = await redisClient.hgetall(req.params.id);
  if (!data.status) return res.status(404).send('Not found');
  res.json(data);
});

router.get('/', async (_, res) => {
  const keys = await redisClient.keys('*');
interface SubmissionData {
    status?: string;
    [key: string]: any;
}

interface SubmissionResponse extends SubmissionData {
    submissionId: string;
}

const all: SubmissionResponse[] = await Promise.all(
    keys.map(async (k: string): Promise<SubmissionResponse> => ({
        submissionId: k,
        ...(await redisClient.hgetall(k) as SubmissionData)
    }))
);
  res.json(all);
});