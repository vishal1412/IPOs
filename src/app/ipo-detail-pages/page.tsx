import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import IPODetailInteractive from './components/IPODetailInteractive';

export const metadata: Metadata = {
  title: 'IPO Detail Pages - IPO Tracker Pro',
  description: 'Comprehensive IPO company profiles with real-time GMP tracking, financial analysis, subscription status, and investment insights for informed decision-making in Indian capital markets.'
};

interface IPOData {
  id: string;
  companyName: string;
  logo: string;
  logoAlt: string;
  sector: string;
  exchange: string;
  status: 'Open' | 'Upcoming' | 'Closed' | 'Listed';
  about: string;
  founded: string;
  headquarters: string;
  employees: string;
  website: string;
  ceo: string;
  issueSize: string;
  priceRange: string;
  lotSize: string;
  openDate: string;
  closeDate: string;
  listingDate: string;
  issueType: string;
  faceValue: string;
  leadManagers: string[];
  registrar: string;
  currentGMP: string;
  gmpPercentage: string;
  gmpTrend: 'up' | 'down';
  lastUpdated: string;
  overallSubscription: string;
  peRatio: string;
  roe: string;
  debtToEquity: string;
  currentRatio: string;
}

async function getIPODetailData() {
  try {
    const [ipoData, metrics, gmpHistoricalData, financialData, subscriptionCategories, documents, relatedIPOs] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/ipo-detail-data.json`, { cache: 'no-store' }).then(res => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/ipo-detail-metrics.json`, { cache: 'no-store' }).then(res => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/ipo-detail-gmp-historical.json`, { cache: 'no-store' }).then(res => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/ipo-detail-financial.json`, { cache: 'no-store' }).then(res => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/ipo-detail-subscription.json`, { cache: 'no-store' }).then(res => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/ipo-detail-documents.json`, { cache: 'no-store' }).then(res => res.json()),
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/ipo-detail-related.json`, { cache: 'no-store' }).then(res => res.json())
    ]);
    
    return { ipoData, metrics, gmpHistoricalData, financialData, subscriptionCategories, documents, relatedIPOs };
  } catch (error) {
    console.error('Error loading IPO detail data:', error);
    return { ipoData: null, metrics: [], gmpHistoricalData: [], financialData: [], subscriptionCategories: [], documents: [], relatedIPOs: [] };
  }
}

export default async function IPODetailPage() {
  const { ipoData, metrics, gmpHistoricalData, financialData, subscriptionCategories, documents, relatedIPOs } = await getIPODetailData();
  
  if (!ipoData) {
    return (
      <>
        <Header className="mb-16" />
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 py-16 text-center">
            <p className="text-text-secondary">Error loading IPO data</p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header className="mb-16" />
      <main className="pt-16">
        <IPODetailInteractive
          ipoData={ipoData}
          metrics={metrics}
          gmpHistoricalData={gmpHistoricalData}
          financialData={financialData}
          subscriptionCategories={subscriptionCategories}
          documents={documents}
          relatedIPOs={relatedIPOs} />

      </main>
    </>
  );

}