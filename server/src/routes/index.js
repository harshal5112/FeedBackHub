const router = require('express').Router();
const { body, param } = require('express-validator');
const auth = require('../controllers/auth');
const feedback = require('../controllers/feedback');
const { wrap, validate, requireOwner } = require('../middleware');

const text = (field, min, max) =>
  body(field).isString().withMessage(`${field} is required`).bail().trim()
    .isLength({ min, max }).withMessage(`${field} must be ${min}-${max} characters`);
const id = [param('id').isMongoId().withMessage('Invalid feedback id'), validate];

router.post('/auth/login',
  body('email').isString().bail().trim().isEmail().withMessage('Enter a valid email'),
  body('password').isString().bail().notEmpty().withMessage('Password is required'),
  validate, wrap(auth.login));
router.get('/auth/me', requireOwner, wrap(auth.me));

router.post('/feedback',
  text('customerName', 2, 60),
  text('comment', 5, 1000),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('rating must be from 1 to 5').toInt(),
  validate, wrap(feedback.create));
router.get('/feedback', requireOwner, wrap(feedback.list));
router.get('/feedback/:id', requireOwner, id, wrap(feedback.getOne));
router.patch('/feedback/:id/status', requireOwner, id,
  body('status').isIn(['pending', 'reviewed']).withMessage('status must be pending or reviewed'),
  validate, wrap(feedback.setStatus));
router.delete('/feedback/:id', requireOwner, id, wrap(feedback.remove));
router.get('/dashboard/stats', requireOwner, wrap(feedback.stats));

module.exports = router;
