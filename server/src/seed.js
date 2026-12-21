const requireEnv = require('./config/env');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

(async () => {
  requireEnv('MONGODB_URI', 'ADMIN_EMAIL', 'ADMIN_PASSWORD');
  const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (ADMIN_PASSWORD.length < 8) throw new Error('ADMIN_PASSWORD needs at least 8 characters');
  await mongoose.connect(MONGODB_URI);
  const password = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await User.findOneAndUpdate({ email: ADMIN_EMAIL.toLowerCase() }, { name: 'Owner', password, role: 'owner' }, { upsert: true });
  console.log('Owner account ready');
  await mongoose.disconnect();
})().catch((err) => { console.error(err.message); process.exit(1); });
