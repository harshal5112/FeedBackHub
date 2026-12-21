const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { fail } = require('../middleware');

const publicUser = ({ id, name, email, role }) => ({ id, name, email, role });

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return fail(res, 401, 'Invalid email or password');
  }
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '8h' });
  return res.json({ success: true, data: { token, user: publicUser(user) } });
};

exports.me = async (req, res) => res.json({ success: true, data: publicUser(req.user) });
