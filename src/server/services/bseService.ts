import axios, { AxiosInstance } from 'axios';
import { API_CONFIG } from '../config/api.config';
import { IPOData, IPODetails } from '../types/ipo.types';

class BSEService {
  private axiosInstance: AxiosInstance;
  private cache: Map<string, { data: any; timestamp: number }>;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_CONFIG.BSE.BASE_URL,
      headers: API_CONFIG.BSE.HEADERS,
      timeout: 10000,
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

  async getCurrentIPOs(): Promise<IPOData[]> {
    const cacheKey = 'bse_current_ipos';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await this.retryRequest(() =>
        this.axiosInstance.get(API_CONFIG.BSE.ENDPOINTS.IPO_LIST)
      );

      const ipoData: IPOData[] = this.transformBSEData(response.data);
      this.setCache(cacheKey, ipoData);
      return ipoData;
    } catch (error) {
      console.error('Error fetching BSE IPOs:', error);
      return [];
    }
  }

  async getIPODetails(issuerCode: string): Promise<IPODetails | null> {
    const cacheKey = `bse_ipo_${issuerCode}`;
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await this.retryRequest(() =>
        this.axiosInstance.get(`${API_CONFIG.BSE.ENDPOINTS.IPO_DETAILS}?IssuerCode=${issuerCode}`)
      );

      const details: IPODetails = this.transformIPODetails(response.data);
      this.setCache(cacheKey, details);
      return details;
    } catch (error) {
      console.error(`Error fetching BSE IPO details for ${issuerCode}:`, error);
      return null;
    }
  }

  async getSMEIPOs(): Promise<IPOData[]> {
    const cacheKey = 'bse_sme_ipos';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await this.retryRequest(() =>
        this.axiosInstance.get(API_CONFIG.BSE.ENDPOINTS.SME_IPO)
      );

      const ipoData: IPOData[] = this.transformBSEData(response.data);
      this.setCache(cacheKey, ipoData);
      return ipoData;
    } catch (error) {
      console.error('Error fetching BSE SME IPOs:', error);
      return [];
    }
  }

  private transformBSEData(rawData: any): IPOData[] {
    if (!rawData || !rawData.Table) return [];

    return rawData.Table.map((item: any) => ({
      id: item.scrip_cd || item.IssuerName?.replace(/\s+/g, '-').toLowerCase(),
      companyName: item.IssuerName || item.compname || '',
      symbol: item.scrip_cd || '',
      openDate: item.OpenDt || item.open_dt || '',
      closeDate: item.CloseDt || item.close_dt || '',
      listingDate: item.ListingDt || item.listing_dt || '',
      issuePrice: item.IssuePrice || item.price || '',
      lotSize: item.MarketLot || item.lot_size || 0,
      issueSize: item.IssueSize || '',
      subscriptionStatus: 'Not Available',
      gmp: 0,
      expectedListing: 0,
      category: item.Category || 'Mainboard',
      exchange: 'BSE',
      status: this.determineStatus(item),
      source: 'BSE',
      lastUpdated: new Date().toISOString(),
    }));
  }

  private transformIPODetails(rawData: any): IPODetails {
    const data = rawData.Table?.[0] || rawData;
    return {
      companyName: data.IssuerName || data.compname || '',
      symbol: data.scrip_cd || '',
      industry: data.industry || '',
      about: data.about || data.description || '',
      objectives: data.objectives ? JSON.parse(data.objectives) : [],
      financials: {
        revenue: data.revenue ? JSON.parse(data.revenue) : [],
        profit: data.profit ? JSON.parse(data.profit) : [],
        assets: data.assets ? JSON.parse(data.assets) : [],
        eps: data.eps ? JSON.parse(data.eps) : [],
      },
      documents: {
        rhp: data.rhp_url || '',
        drhp: data.drhp_url || '',
        prospectus: data.prospectus_url || '',
      },
      promoters: data.promoters ? JSON.parse(data.promoters) : [],
      underwriters: data.underwriters ? JSON.parse(data.underwriters) : [],
      registrar: data.registrar || '',
      reservations: data.reservations ? JSON.parse(data.reservations) : [],
    };
  }

  private determineStatus(item: any): string {
    const today = new Date();
    const openDate = new Date(item.OpenDt || item.open_dt);
    const closeDate = new Date(item.CloseDt || item.close_dt);
    const listingDate = new Date(item.ListingDt || item.listing_dt);

    if (listingDate && listingDate < today) return 'Listed';
    if (closeDate < today) return 'Closed';
    if (openDate <= today && closeDate >= today) return 'Open';
    if (openDate > today) return 'Upcoming';
    return 'Unknown';
  }
}

export default new BSEService();