import axios, { AxiosInstance } from 'axios';
import { API_CONFIG } from '../config/api.config';
import { IPOData, IPODetails } from '../types/ipo.types';

class NSEService {
  private axiosInstance: AxiosInstance;
  private cache: Map<string, { data: any; timestamp: number }>;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_CONFIG.NSE.BASE_URL,
      headers: API_CONFIG.NSE.HEADERS,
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
    const cacheKey = 'nse_current_ipos';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await this.retryRequest(() =>
        this.axiosInstance.get(API_CONFIG.NSE.ENDPOINTS.IPO_LIST)
      );

      const ipoData: IPOData[] = this.transformNSEData(response.data);
      this.setCache(cacheKey, ipoData);
      return ipoData;
    } catch (error) {
      console.error('Error fetching NSE IPOs:', error);
      return [];
    }
  }

  async getIPODetails(symbol: string): Promise<IPODetails | null> {
    const cacheKey = `nse_ipo_${symbol}`;
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await this.retryRequest(() =>
        this.axiosInstance.get(`${API_CONFIG.NSE.ENDPOINTS.IPO_DETAILS}?symbol=${symbol}`)
      );

      const details: IPODetails = this.transformIPODetails(response.data);
      this.setCache(cacheKey, details);
      return details;
    } catch (error) {
      console.error(`Error fetching NSE IPO details for ${symbol}:`, error);
      return null;
    }
  }

  async getSMEIPOs(): Promise<IPOData[]> {
    const cacheKey = 'nse_sme_ipos';
    const cached = this.getCached(cacheKey);
    if (cached) return cached;

    try {
      const response = await this.retryRequest(() =>
        this.axiosInstance.get(API_CONFIG.NSE.ENDPOINTS.SME_IPO)
      );

      const ipoData: IPOData[] = this.transformNSEData(response.data);
      this.setCache(cacheKey, ipoData);
      return ipoData;
    } catch (error) {
      console.error('Error fetching NSE SME IPOs:', error);
      return [];
    }
  }

  private transformNSEData(rawData: any): IPOData[] {
    if (!rawData || !Array.isArray(rawData)) return [];

    return rawData.map(item => ({
      id: item.symbol || item.companyName?.replace(/\s+/g, '-').toLowerCase(),
      companyName: item.companyName || item.issuerName || '',
      symbol: item.symbol || '',
      openDate: item.issueStartDate || item.openDate || '',
      closeDate: item.issueEndDate || item.closeDate || '',
      listingDate: item.listingDate || '',
      issuePrice: item.issuePrice || item.priceRange || '',
      lotSize: item.lotSize || item.minimumLot || 0,
      issueSize: item.issueSize || '',
      subscriptionStatus: item.subscriptionStatus || 'Not Available',
      gmp: 0, // Will be overridden from GMP data
      expectedListing: 0,
      category: item.category || 'Mainboard',
      exchange: 'NSE',
      status: this.determineStatus(item),
      source: 'NSE',
      lastUpdated: new Date().toISOString(),
    }));
  }

  private transformIPODetails(rawData: any): IPODetails {
    return {
      companyName: rawData.companyName || '',
      symbol: rawData.symbol || '',
      industry: rawData.industry || '',
      about: rawData.about || rawData.description || '',
      objectives: rawData.objectives || [],
      financials: {
        revenue: rawData.financials?.revenue || [],
        profit: rawData.financials?.profit || [],
        assets: rawData.financials?.assets || [],
        eps: rawData.financials?.eps || [],
      },
      documents: {
        rhp: rawData.documents?.rhp || '',
        drhp: rawData.documents?.drhp || '',
        prospectus: rawData.documents?.prospectus || '',
      },
      promoters: rawData.promoters || [],
      underwriters: rawData.underwriters || [],
      registrar: rawData.registrar || '',
      reservations: rawData.reservations || [],
    };
  }

  private determineStatus(item: any): string {
    const today = new Date();
    const openDate = new Date(item.issueStartDate || item.openDate);
    const closeDate = new Date(item.issueEndDate || item.closeDate);
    const listingDate = new Date(item.listingDate);

    if (listingDate && listingDate < today) return 'Listed';
    if (closeDate < today) return 'Closed';
    if (openDate <= today && closeDate >= today) return 'Open';
    if (openDate > today) return 'Upcoming';
    return 'Unknown';
  }
}

export default new NSEService();