"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const uuid_1 = require("uuid");
const common_1 = require("../common");
exports.router = (0, express_1.Router)();
exports.router.post('/', async (req, res) => {
    const { problemId, code, language } = req.body;
    const submissionId = (0, uuid_1.v4)();
    await common_1.submissionQueue.add(submissionId, { submissionId, problemId, code, language });
    await common_1.redisClient.hset(submissionId, 'status', 'queued');
    res.status(202).json({ submissionId });
});
exports.router.get('/:id', async (req, res) => {
    const data = await common_1.redisClient.hgetall(req.params.id);
    if (!data.status)
        return res.status(404).send('Not found');
    res.json(data);
});
exports.router.get('/', async (_, res) => {
    const keys = await common_1.redisClient.keys('*');
    const all = await Promise.all(keys.map(async (k) => ({
        submissionId: k,
        ...await common_1.redisClient.hgetall(k)
    })));
    res.json(all);
});
