const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const admin = require('./firebase/admin');
const authRoutes = require('./routes/auth');
const deviceRoutes = require('./routes/devices');
const commandRoutes = require('./routes/commands');
const { authMiddleware } = require('./middleware/authMiddleware');
const { rateLimiter } = require('./middleware/rateLimiter');

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimiter);

// routes
app.use('/api/auth', authRoutes);
app.use('/api/devices', authMiddleware, deviceRoutes);
app.use('/api/commands', authMiddleware, commandRoutes);

// health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

// error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`ITACHI ADMIRE backend running on port ${PORT}`);
});
