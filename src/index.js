import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './routes/index.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Finance Dashboard API is Live', version: '1.0.0' });
});
app.use('/api', router);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

app.listen(PORT, () => {
  console.log(`
  🚀 Finance Backend (JavaScript) running on http://localhost:${PORT}
  🛠️ Health Check: http://localhost:${PORT}/health
  📖 API docs base: http://localhost:${PORT}/api
  `);
});
