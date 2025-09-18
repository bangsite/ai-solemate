import request from 'supertest';
import app from '../app.js';
import mongoose from 'mongoose';
import connectDB from '../config/database.js';

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Auth API', () => {
  it('POST /api/auth/register should create a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: '123456',
        name: 'Test User',
      });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe('test@example.com');
  });

  it('POST /api/auth/login should return token for valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: '123456',
      });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
  });
});