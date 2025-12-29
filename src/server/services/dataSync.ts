import fs from 'fs/promises';
import path from 'path';
import ipoAlertsService from './ipoAlertsService';
import { DATA_PATHS } from '../config/api.config';
import { IPOData, GMPOverride, AdminOverride } from '../types/ipo.types';

export async function syncIPOData(): Promise<void> {
  try {
    console.log('Starting IPO data synchronization from IPO Alerts API...');

    // Fetch data from IPO Alerts API
    const allIPOs = await ipoAlertsService.getAllIPOs();

    // Deduplicate data (in case of duplicates from API)
    const uniqueIPOs = deduplicateIPOs(allIPOs);

    // Apply GMP overrides
    const gmpOverrides = await loadGMPOverrides();
    const iposWithGMP = applyGMPOverrides(uniqueIPOs, gmpOverrides);

    // Apply admin overrides
    const adminOverrides = await loadAdminOverrides();
    const finalIPOs = applyAdminOverrides(iposWithGMP, adminOverrides);

    // Save to JSON file
    await saveDataToFile(DATA_PATHS.IPO_DATA, finalIPOs);

    // Update dashboard data
    await updateDashboardData(finalIPOs);

    // Update calendar data
    await updateCalendarData(finalIPOs);

    console.log(`Successfully synced ${finalIPOs.length} IPOs from IPO Alerts`);
  } catch (error) {
    console.error('Error syncing IPO data:', error);
    throw error;
  }
}

function deduplicateIPOs(ipos: IPOData[]): IPOData[] {
  const seen = new Map<string, IPOData>();

  for (const ipo of ipos) {
    const key = `${ipo.companyName}-${ipo.openDate}`;
    if (!seen.has(key) || seen.get(key)!.source === 'BSE') {
      // Prefer NSE data over BSE
      seen.set(key, ipo);
    }
  }

  return Array.from(seen.values());
}

async function loadGMPOverrides(): Promise<GMPOverride[]> {
  try {
    const data = await fs.readFile(DATA_PATHS.GMP_OVERRIDES, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.log('No GMP overrides found, creating empty file');
    await saveDataToFile(DATA_PATHS.GMP_OVERRIDES, []);
    return [];
  }
}

async function loadAdminOverrides(): Promise<AdminOverride[]> {
  try {
    const data = await fs.readFile(DATA_PATHS.ADMIN_OVERRIDES, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.log('No admin overrides found, creating empty file');
    await saveDataToFile(DATA_PATHS.ADMIN_OVERRIDES, []);
    return [];
  }
}

function applyGMPOverrides(ipos: IPOData[], overrides: GMPOverride[]): IPOData[] {
  const overrideMap = new Map(overrides.map(o => [o.symbol, o]));

  return ipos.map(ipo => {
    const override = overrideMap.get(ipo.symbol);
    if (override) {
      return {
        ...ipo,
        gmp: override.gmp,
        expectedListing: override.expectedListing,
      };
    }
    return ipo;
  });
}

function applyAdminOverrides(ipos: IPOData[], overrides: AdminOverride[]): IPOData[] {
  const overridesBySymbol = overrides.reduce((acc, override) => {
    if (!acc[override.symbol]) acc[override.symbol] = [];
    acc[override.symbol].push(override);
    return acc;
  }, {} as Record<string, AdminOverride[]>);

  return ipos.map(ipo => {
    const ipoOverrides = overridesBySymbol[ipo.symbol];
    if (!ipoOverrides) return ipo;

    const modifiedIPO = { ...ipo };
    for (const override of ipoOverrides) {
      (modifiedIPO as any)[override.field] = override.overrideValue;
    }
    return modifiedIPO;
  });
}

async function saveDataToFile(filePath: string, data: any): Promise<void> {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

async function updateDashboardData(ipos: IPOData[]): Promise<void> {
  const stats = {
    totalIPOs: ipos.length,
    openIPOs: ipos.filter(ipo => ipo.status === 'Open').length,
    upcomingIPOs: ipos.filter(ipo => ipo.status === 'Upcoming').length,
    closedIPOs: ipos.filter(ipo => ipo.status === 'Closed').length,
    listedIPOs: ipos.filter(ipo => ipo.status === 'Listed').length,
    mainboardIPOs: ipos.filter(ipo => ipo.category === 'Mainboard').length,
    smeIPOs: ipos.filter(ipo => ipo.category === 'SME').length,
    lastUpdated: new Date().toISOString(),
  };

  await saveDataToFile('public/data/dashboard-stats.json', stats);
  await saveDataToFile('public/data/dashboard-ipos.json', ipos);
}

async function updateCalendarData(ipos: IPOData[]): Promise<void> {
  const events = ipos.map(ipo => ({
    id: ipo.id,
    title: ipo.companyName,
    start: ipo.openDate,
    end: ipo.closeDate,
    listing: ipo.listingDate,
    category: ipo.category,
    exchange: ipo.exchange,
    status: ipo.status,
    gmp: ipo.gmp,
  }));

  const timelines = ipos
    .filter(ipo => ipo.status === 'Open' || ipo.status === 'Upcoming')
    .map(ipo => ({
      id: ipo.id,
      company: ipo.companyName,
      openDate: ipo.openDate,
      closeDate: ipo.closeDate,
      listingDate: ipo.listingDate,
      daysRemaining: calculateDaysRemaining(ipo.closeDate),
    }));

  await saveDataToFile('public/data/calendar-events.json', events);
  await saveDataToFile('public/data/calendar-timelines.json', timelines);
}

function calculateDaysRemaining(closeDate: string): number {
  const today = new Date();
  const close = new Date(closeDate);
  const diff = close.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}