import axios, { AxiosInstance } from 'axios';
import { API_CONFIG } from '../config/api.config';
import { IPOData } from '../types/ipo.types';

class IPOAlertsService {
  private axiosInstance: AxiosInstance;
  private cache: Map<string, { data: any; timestamp: number }>;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_CONFIG.IPO_ALERTS.BASE_URL,
      headers: API_CONFIG.IPO_ALERTS.HEADERS,
      timeout: 30000, // Increased timeout for better reliability
    });
    this.cache = new Map();
  }

  private async retryRequest<T>(
    requestFn: () => Promise<T>,
    attempts: number = API_CONFIG.RETRY.MAX_ATTEMPTS
  ): Promise<T> {
    try {
      return await requestFn();
    } catch (error) {
      if (attempts > 1) {
        await new Promise(resolve => setTimeout(resolve, API_CONFIG.RETRY.DELAY));
        return this.retryRequest(requestFn, attempts - 1);
      }
      throw error;
    }
  }

  private getCached(key: string): any | null {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < API_CONFIG.CACHE.DURATION) {
      return cached.data;
    }
    return null;
  }

  private setCache(key: string, data: any): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  async getOpenIPOs(): Promise<IPOData[]> {
    const cacheKey = 'ipo_alerts_open';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await this.retryRequest(() =>
        this.axiosInstance.get(API_CONFIG.IPO_ALERTS.ENDPOINTS.OPEN_IPOS)
      );

      const ipoData: IPOData[] = this.transformIPOAlertsData(response.data, 'Open');
      this.setCache(cacheKey, ipoData);
      return ipoData;
    } catch (error) {
      console.error('Error fetching open IPOs from IPO Alerts:', error);
      return [];
    }
  }

  async getClosedIPOs(year?: number): Promise<IPOData[]> {
    const cacheKey = `ipo_alerts_closed_${year || 'current'}`;
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    try {
      const endpoint = year 
        ? `/ipos?status=closed&type=EQ&year=${year}`
        : API_CONFIG.IPO_ALERTS.ENDPOINTS.CLOSED_IPOS;
      
      const response = await this.retryRequest(() =>
        this.axiosInstance.get(endpoint)
      );

      const ipoData: IPOData[] = this.transformIPOAlertsData(response.data, 'Closed');
      this.setCache(cacheKey, ipoData);
      return ipoData;
    } catch (error) {
      console.error('Error fetching closed IPOs from IPO Alerts:', error);
      return [];
    }
  }

  async getUpcomingIPOs(): Promise<IPOData[]> {
    const cacheKey = 'ipo_alerts_upcoming';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await this.retryRequest(() =>
        this.axiosInstance.get(API_CONFIG.IPO_ALERTS.ENDPOINTS.UPCOMING_IPOS)
      );

      const ipoData: IPOData[] = this.transformIPOAlertsData(response.data, 'Upcoming');
      this.setCache(cacheKey, ipoData);
      return ipoData;
    } catch (error) {
      console.error('Error fetching upcoming IPOs from IPO Alerts:', error);
      return [];
    }
  }

  async getAllIPOs(): Promise<IPOData[]> {
    try {
      const [openIPOs, closedIPOs, upcomingIPOs] = await Promise.all([
        this.getOpenIPOs(),
        this.getClosedIPOs(),
        this.getUpcomingIPOs(),
      ]);

      return [...openIPOs, ...closedIPOs, ...upcomingIPOs];
    } catch (error) {
      console.error('Error fetching all IPOs from IPO Alerts:', error);
      return [];
    }
  }

  private transformIPOAlertsData(rawData: any, defaultStatus: string): IPOData[] {
    // Handle various API response formats
    let dataArray = rawData;
    
    if (!Array.isArray(rawData)) {
      if (rawData?.data && Array.isArray(rawData.data)) {
        dataArray = rawData.data;
      } else if (rawData?.ipos && Array.isArray(rawData.ipos)) {
        dataArray = rawData.ipos;
      } else if (rawData?.results && Array.isArray(rawData.results)) {
        dataArray = rawData.results;
      } else {
        console.warn('Unexpected API response format:', rawData);
        return [];
      }
    }

    return dataArray.map((item: any) => {
      // Extract dates with fallbacks
      const openDate = item.open_date || item.start_date || item.openDate || 
                       item.bidding_start_date || '';
      const closeDate = item.close_date || item.end_date || item.closeDate || 
                        item.bidding_end_date || '';
      const listingDate = item.listing_date || item.listingDate || 
                          item.expected_listing_date || '';

      // Extract price information
      const priceMin = item.price_min || item.min_price || item.floor_price || 0;
      const priceMax = item.price_max || item.max_price || item.cap_price || 0;
      const issuePrice = item.price || item.issue_price || item.issuePrice || 
                         (priceMin && priceMax ? `₹${priceMin}-${priceMax}` : '');

      // Extract subscription and GMP
      const subscription = item.subscription || item.subscription_status || 
                          item.subscriptionStatus || 'Not Available';
      const gmp = item.gmp || item.grey_market_premium || item.greyMarketPremium || 0;

      return {
        id: item.id || item.symbol || item.scrip_code || 
            item.name?.replace(/\s+/g, '-').toLowerCase() || 
            `ipo-${Date.now()}-${Math.random()}`,
        companyName: item.name || item.company_name || item.companyName || 'Unknown Company',
        symbol: item.symbol || item.scrip_code || item.ticker || '',
        openDate,
        closeDate,
        listingDate,
        issuePrice,
        priceMin,
        priceMax,
        lotSize: item.lot_size || item.minimum_lot || item.lotSize || item.min_lot || 0,
        issueSize: item.issue_size || item.issueSize || item.total_issue_size || '',
        subscriptionStatus: subscription,
        gmp: typeof gmp === 'number' ? gmp : parseFloat(String(gmp).replace(/[^\d.-]/g, '')) || 0,
        expectedListing: item.expected_listing || item.listing_gain || 
                        item.expectedListing || 0,
        category: item.category || item.type || item.segment || 'Mainboard',
        exchange: item.exchange || this.determineExchange(item),
        status: item.status || defaultStatus,
        source: 'IPO Alerts API',
        lastUpdated: new Date().toISOString(),
        // Additional fields for better UI display
        logo: item.logo || item.company_logo || '',
        sector: item.sector || item.industry || '',
      };
    });
  }

  private determineExchange(item: any): string {
    // Determine exchange based on available data
    if (item.exchange) return item.exchange;
    if (item.listed_on?.includes('NSE')) return 'NSE';
    if (item.listed_on?.includes('BSE')) return 'BSE';
    if (item.exchanges?.includes('NSE')) return 'NSE';
    if (item.exchanges?.includes('BSE')) return 'BSE';
    return 'NSE/BSE'; // Default to both
  }
}

export default new IPOAlertsService();