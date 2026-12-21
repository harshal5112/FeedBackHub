const request = require('supertest');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const app = require('../src/app');
const User = require('../src/models/User');
const Feedback = require('../src/models/Feedback');

process.env.JWT_SECRET = 'test-only-secret';
// Dedicated database, never MONGODB_URI: it is dropped after the run.
const uri = process.env.MONGODB_TEST_URI || 'mongodb://127.0.0.1:27017/feedbackhub_test';
const sample = { customerName: 'Asha', rating: 4, comment: 'Quick and friendly service' };
let auth;
let id;

beforeAll(async () => {
  if (!new URL(uri).pathname.endsWith('_test')) throw new Error('Test database name must end in _test');
  await mongoose.connect(uri);
  await mongoose.connection.dropDatabase();
  await User.create({ name: 'Owner', email: 'o@test.com', password: await bcrypt.hash('secret123', 10) });
  const res = await request(app).post('/api/auth/login').send({ email: 'o@test.com', password: 'secret123' });
  auth = { Authorization: `Bearer ${res.body.data.token}` };
});
afterAll(async () => { await mongoose.connection.dropDatabase(); await mongoose.disconnect(); });

test('login succeeds without exposing the hash', async () => {
  const res = await request(app).get('/api/auth/me').set(auth);
  expect(res.status).toBe(200);
  expect(res.body.data.password).toBeUndefined();
});
test('login rejects a wrong password', async () => {
  const res = await request(app).post('/api/auth/login').send({ email: 'o@test.com', password: 'nope' });
  expect(res.status).toBe(401);
});
test('submits feedback', async () => {
  const res = await request(app).post('/api/feedback').send(sample);
  expect(res.status).toBe(201);
  id = res.body.data._id;
});
test.each([{}, { ...sample, rating: 6 }, { ...sample, comment: '     ' }])('rejects invalid input %j', async (body) => {
  expect((await request(app).post('/api/feedback').send(body)).status).toBe(400);
  expect(await Feedback.countDocuments()).toBe(1);
});
test('rejects malformed JSON', async () => {
  const res = await request(app).post('/api/feedback').set('Content-Type', 'application/json').send('{bad');
  expect(res.status).toBe(400);
});
test('protects admin routes', async () => {
  expect((await request(app).get('/api/feedback')).status).toBe(401);
  expect((await request(app).delete(`/api/feedback/${id}`)).status).toBe(401);
});
test('owner lists feedback', async () => {
  const res = await request(app).get('/api/feedback').set(auth);
  expect(res.body.data).toHaveLength(1);
});
test('updates status and reports stats', async () => {
  await request(app).patch(`/api/feedback/${id}/status`).set(auth).send({ status: 'reviewed' }).expect(200);
  const res = await request(app).get('/api/dashboard/stats').set(auth);
  expect(res.body.data).toEqual({ total: 1, averageRating: 4, pending: 0, reviewed: 1 });
});
test('deletes, then returns 404; bad id returns 400', async () => {
  await request(app).delete(`/api/feedback/${id}`).set(auth).expect(200);
  await request(app).get(`/api/feedback/${id}`).set(auth).expect(404);
  await request(app).get('/api/feedback/abc').set(auth).expect(400);
});
