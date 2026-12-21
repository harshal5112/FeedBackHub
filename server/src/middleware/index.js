const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');

const fail = (res, status, message, errors) => res.status(status).json({ success: false, message, errors });
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

const validate = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();
  return fail(res, 400, 'Validation failed', result.array().map((e) => ({ field: e.path, message: e.msg })));
};

const requireOwner = wrap(async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) return fail(res, 401, 'Please log in');
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return fail(res, 401, 'Session expired or invalid');
  }
  const user = await User.findById(payload.id);
  if (!user) return fail(res, 401, 'Account not found');
  if (user.role !== 'owner') return fail(res, 403, 'Access denied');
  req.user = user;
  return next();
});

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  fail(res, status, status === 500 ? 'Something went wrong' : 'Malformed request');
};

module.exports = { fail, wrap, validate, requireOwner, errorHandler };
