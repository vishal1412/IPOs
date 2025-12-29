import express, { Request, Response } from 'express';
import fs from 'fs/promises';
import { DATA_PATHS } from '../config/api.config';
import nseService from '../services/nseService';
import bseService from '../services/bseService';
import ipoAlertsService from '../services/ipoAlertsService';

const router = express.Router();

// Get all IPOs
router.get('/all', async (req, res) => {
  try {
    const ipos = await ipoAlertsService.getAllIPOs();
    res.json(ipos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch all IPOs' });
  }
});

// Get IPO by symbol
router.get('/:symbol', async (req: Request, res: Response) => {
  try {
    const { symbol } = req.params;
    const data = await fs.readFile(DATA_PATHS.IPO_DATA, 'utf-8');
    const ipos = JSON.parse(data);
    const ipo = ipos.find((i: any) => i.symbol === symbol);

    if (!ipo) {
      return res.status(404).json({ error: 'IPO not found' });
    }

    res.json(ipo);
  } catch (error) {
    console.error('Error reading IPO data:', error);
    res.status(500).json({ error: 'Failed to fetch IPO data' });
  }
});

// Get IPO details from live source
router.get('/:symbol/details', async (req: Request, res: Response) => {
  try {
    const { symbol } = req.params;
    const { exchange } = req.query;

    let details = null;
    if (exchange === 'NSE') {
      details = await nseService.getIPODetails(symbol);
    } else if (exchange === 'BSE') {
      details = await bseService.getIPODetails(symbol);
    } else {
      // Try both
      details = await nseService.getIPODetails(symbol);
      if (!details) {
        details = await bseService.getIPODetails(symbol);
      }
    }

    if (!details) {
      return res.status(404).json({ error: 'IPO details not found' });
    }

    res.json(details);
  } catch (error) {
    console.error('Error fetching IPO details:', error);
    res.status(500).json({ error: 'Failed to fetch IPO details' });
  }
});

// Get subscription status
router.get('/:symbol/subscription', async (req: Request, res: Response) => {
  try {
    const { symbol } = req.params;
    const data = await fs.readFile(DATA_PATHS.SUBSCRIPTION_STATUS, 'utf-8');
    const subscriptions = JSON.parse(data);
    const subscription = subscriptions.find((s: any) => s.symbol === symbol);

    if (!subscription) {
      return res.status(404).json({ error: 'Subscription data not found' });
    }

    res.json(subscription);
  } catch (error) {
    console.error('Error reading subscription data:', error);
    res.status(500).json({ error: 'Failed to fetch subscription data' });
  }
});

// Get GMP data
router.get('/:symbol/gmp', async (req: Request, res: Response) => {
  try {
    const { symbol } = req.params;
    const data = await fs.readFile(DATA_PATHS.GMP_OVERRIDES, 'utf-8');
    const gmpData = JSON.parse(data);
    const gmp = gmpData.find((g: any) => g.symbol === symbol);

    if (!gmp) {
      return res.status(404).json({ error: 'GMP data not found' });
    }

    res.json(gmp);
  } catch (error) {
    console.error('Error reading GMP data:', error);
    res.status(500).json({ error: 'Failed to fetch GMP data' });
  }
});

// Get dashboard stats
router.get('/stats/dashboard', async (req: Request, res: Response) => {
  try {
    const data = await fs.readFile('public/data/dashboard-stats.json', 'utf-8');
    const stats = JSON.parse(data);
    res.json(stats);
  } catch (error) {
    console.error('Error reading dashboard stats:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

// Get calendar events
router.get('/calendar/events', async (req: Request, res: Response) => {
  try {
    const data = await fs.readFile('public/data/calendar-events.json', 'utf-8');
    const events = JSON.parse(data);
    res.json(events);
  } catch (error) {
    console.error('Error reading calendar events:', error);
    res.status(500).json({ error: 'Failed to fetch calendar events' });
  }
});

// Get open IPOs
router.get('/open', async (req, res) => {
  try {
    const ipos = await ipoAlertsService.getOpenIPOs();
    res.json(ipos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch open IPOs' });
  }
});

// Get closed IPOs
router.get('/closed', async (req, res) => {
  try {
    const year = req.query.year ? parseInt(req.query.year as string) : undefined;
    const ipos = await ipoAlertsService.getClosedIPOs(year);
    res.json(ipos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch closed IPOs' });
  }
});

// Get upcoming IPOs
router.get('/upcoming', async (req, res) => {
  try {
    const ipos = await ipoAlertsService.getUpcomingIPOs();
    res.json(ipos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch upcoming IPOs' });
  }
});

export default router;