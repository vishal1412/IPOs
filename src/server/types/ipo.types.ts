export interface IPOData {
  id: string;
  companyName: string;
  symbol: string;
  openDate: string;
  closeDate: string;
  listingDate: string;
  issuePrice: string;
  lotSize: number;
  issueSize: string;
  subscriptionStatus: string;
  gmp: number;
  expectedListing: number;
  category: string;
  exchange: string;
  status: string;
  source: string;
  lastUpdated: string;
}

export interface IPODetails {
  companyName: string;
  symbol: string;
  industry: string;
  about: string;
  objectives: string[];
  financials: {
    revenue: FinancialData[];
    profit: FinancialData[];
    assets: FinancialData[];
    eps: FinancialData[];
  };
  documents: {
    rhp: string;
    drhp: string;
    prospectus: string;
  };
  promoters: Promoter[];
  underwriters: string[];
  registrar: string;
  reservations: Reservation[];
}

export interface FinancialData {
  year: string;
  value: number;
}

export interface Promoter {
  name: string;
  holding: number;
}

export interface Reservation {
  category: string;
  shares: number;
  percentage: number;
}

export interface GMPOverride {
  symbol: string;
  gmp: number;
  expectedListing: number;
  source: string;
  lastUpdated: string;
}

export interface SubscriptionData {
  symbol: string;
  retail: number;
  qib: number;
  nii: number;
  total: number;
  lastUpdated: string;
}

export interface AdminOverride {
  id: string;
  symbol: string;
  field: string;
  originalValue: any;
  overrideValue: any;
  reason: string;
  updatedBy: string;
  updatedAt: string;
}