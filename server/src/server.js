const requireEnv = require('./config/env');
const mongoose = require('mongoose');
const app = require('./app');

(async () => {
  requireEnv('MONGODB_URI', 'JWT_SECRET');
  await mongoose.connect(process.env.MONGODB_URI);
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`API running on port ${port}`));
})().catch((err) => { console.error('Startup failed:', err.message); process.exit(1); });
