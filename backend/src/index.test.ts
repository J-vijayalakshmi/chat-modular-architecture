import request from 'supertest';
import express from 'express';
import jwt from 'jsonwebtoken';
import '../ai-adapters/mock';

const app = require('./index');

describe('API', () => {
  it('should reject invalid login', async () => {
    const res = await request(app).post('/api/auth/login').send({ username: 'x', password: 'y' });
    expect(res.status).toBe(401);
  });
});
