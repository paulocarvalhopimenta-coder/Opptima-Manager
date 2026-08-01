import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { initializeDatabase } from './db/init.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Initialize database
initializeDatabase();

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Opptima Manager API running' });
});

// Financial routes (to be implemented)
app.use('/api/transactions', (req, res) => {
  res.status(501).json({ message: 'Routes not implemented yet' });
});

app.listen(PORT, () => {
  console.log(`✓ Opptima Manager Server running on http://localhost:${PORT}`);
});
