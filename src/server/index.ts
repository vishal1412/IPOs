import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cron from 'node-cron';
import ipoRoutes from './routes/ipoRoutes';
import adminRoutes from './routes/adminRoutes';
import { syncIPOData } from './services/dataSync';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/ipo', ipoRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Schedule data sync every 6 hours
cron.schedule('0 */6 * * *', async () => {
  console.log('Running scheduled data sync...');
  await syncIPOData();
});

// Initial data sync on server start
syncIPOData().then(() => {
  console.log('Initial data sync completed');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;