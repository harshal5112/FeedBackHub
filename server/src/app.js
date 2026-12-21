const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { fail, errorHandler } = require('./middleware');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));
app.use((req, res, next) => { req.body = req.body || {}; next(); });
app.use('/api', routes);
app.use((req, res) => fail(res, 404, 'Route not found'));
app.use(errorHandler);
module.exports = app;
