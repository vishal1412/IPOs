import express, { Request, Response } from 'express';
import fs from 'fs/promises';
import { DATA_PATHS } from '../config/api.config';
import { AdminOverride, GMPOverride, SubscriptionData } from '../types/ipo.types';
import { syncIPOData } from '../services/dataSync';

const router = express.Router();

// Get all admin overrides
router.get('/overrides', async (req: Request, res: Response) => {
  try {
    const data = await fs.readFile(DATA_PATHS.ADMIN_OVERRIDES, 'utf-8');
    const overrides = JSON.parse(data);
    res.json(overrides);
  } catch (error) {
    console.error('Error reading admin overrides:', error);
    res.status(500).json({ error: 'Failed to fetch admin overrides' });
  }
});

// Create admin override
router.post('/overrides', async (req: Request, res: Response) => {
  try {
    const override: AdminOverride = {
      ...req.body,
      id: Date.now().toString(),
      updatedAt: new Date().toISOString(),
    };

    const data = await fs.readFile(DATA_PATHS.ADMIN_OVERRIDES, 'utf-8');
    const overrides = JSON.parse(data);
    overrides.push(override);

    await fs.writeFile(DATA_PATHS.ADMIN_OVERRIDES, JSON.stringify(overrides, null, 2));

    // Trigger data sync to apply overrides
    await syncIPOData();

    res.status(201).json(override);
  } catch (error) {
    console.error('Error creating admin override:', error);
    res.status(500).json({ error: 'Failed to create admin override' });
  }
});

// Update admin override
router.put('/overrides/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await fs.readFile(DATA_PATHS.ADMIN_OVERRIDES, 'utf-8');
    const overrides = JSON.parse(data);

    const index = overrides.findIndex((o: AdminOverride) => o.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Override not found' });
    }

    overrides[index] = {
      ...overrides[index],
      ...req.body,
      updatedAt: new Date().toISOString(),
    };

    await fs.writeFile(DATA_PATHS.ADMIN_OVERRIDES, JSON.stringify(overrides, null, 2));

    // Trigger data sync to apply overrides
    await syncIPOData();

    res.json(overrides[index]);
  } catch (error) {
    console.error('Error updating admin override:', error);
    res.status(500).json({ error: 'Failed to update admin override' });
  }
});

// Delete admin override
router.delete('/overrides/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await fs.readFile(DATA_PATHS.ADMIN_OVERRIDES, 'utf-8');
    const overrides = JSON.parse(data);

    const filteredOverrides = overrides.filter((o: AdminOverride) => o.id !== id);

    await fs.writeFile(DATA_PATHS.ADMIN_OVERRIDES, JSON.stringify(filteredOverrides, null, 2));

    // Trigger data sync to apply changes
    await syncIPOData();

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting admin override:', error);
    res.status(500).json({ error: 'Failed to delete admin override' });
  }
});

// Update GMP data
router.post('/gmp', async (req: Request, res: Response) => {
  try {
    const gmpData: GMPOverride = {
      ...req.body,
      lastUpdated: new Date().toISOString(),
    };

    const data = await fs.readFile(DATA_PATHS.GMP_OVERRIDES, 'utf-8');
    const gmpList = JSON.parse(data);

    const index = gmpList.findIndex((g: GMPOverride) => g.symbol === gmpData.symbol);
    if (index !== -1) {
      gmpList[index] = gmpData;
    } else {
      gmpList.push(gmpData);
    }

    await fs.writeFile(DATA_PATHS.GMP_OVERRIDES, JSON.stringify(gmpList, null, 2));

    // Trigger data sync to apply GMP changes
    await syncIPOData();

    res.json(gmpData);
  } catch (error) {
    console.error('Error updating GMP data:', error);
    res.status(500).json({ error: 'Failed to update GMP data' });
  }
});

// Update subscription status
router.post('/subscription', async (req: Request, res: Response) => {
  try {
    const subscriptionData: SubscriptionData = {
      ...req.body,
      lastUpdated: new Date().toISOString(),
    };

    const data = await fs.readFile(DATA_PATHS.SUBSCRIPTION_STATUS, 'utf-8');
    const subscriptions = JSON.parse(data);

    const index = subscriptions.findIndex((s: SubscriptionData) => s.symbol === subscriptionData.symbol);
    if (index !== -1) {
      subscriptions[index] = subscriptionData;
    } else {
      subscriptions.push(subscriptionData);
    }

    await fs.writeFile(DATA_PATHS.SUBSCRIPTION_STATUS, JSON.stringify(subscriptions, null, 2));

    res.json(subscriptionData);
  } catch (error) {
    console.error('Error updating subscription data:', error);
    res.status(500).json({ error: 'Failed to update subscription data' });
  }
});

// Trigger manual data sync
router.post('/sync', async (req: Request, res: Response) => {
  try {
    await syncIPOData();
    res.json({ message: 'Data sync completed successfully' });
  } catch (error) {
    console.error('Error syncing data:', error);
    res.status(500).json({ error: 'Failed to sync data' });
  }
});

export default router;