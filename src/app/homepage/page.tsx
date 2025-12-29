import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HomepageInteractive from './components/HomepageInteractive';

export const metadata: Metadata = {
  title: 'Homepage - IPO Tracker Pro',
  description: 'Your gateway to IPO intelligence with real-time tracking, comprehensive analysis, and expert insights for informed IPO investment decisions in the Indian capital markets.'
};

interface IPOSuggestion {
  id: string;
  companyName: string;
  status: string;
}

interface TrendingIPO {
  id: string;
  companyName: string;
  logo: string;
  logoAlt: string;
  sector: string;
  priceRange: string;
  gmp: string;
  gmpPercentage: number;
  subscriptionStatus: string;
  status: 'Open' | 'Upcoming' | 'Closed';
}

interface QuickAccessCard {
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
}

interface MarketStat {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
}

async function getHomepageData() {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  
  try {
    // Try to fetch trending IPOs from API first
    let trendingIPOs: TrendingIPO[] = [];
    
    try {
      const apiResponse = await fetch(`${API_BASE_URL}/ipo/all`, {
        cache: 'no-store',
        next: { revalidate: 0 }
      });
      
      if (apiResponse.ok) {
        const apiData = await apiResponse.json();
        
        // Transform API data to trending IPOs format
        trendingIPOs = apiData
          .filter((ipo: any) => ipo.status === 'open' || ipo.status === 'upcoming')
          .slice(0, 6)
          .map((ipo: any) => ({
            id: ipo.id,
            companyName: ipo.companyName,
            logo: ipo.logo || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
            logoAlt: `${ipo.companyName} company logo`,
            sector: ipo.segment || ipo.category || 'Mainboard',
            priceRange: ipo.priceRange || `₹${ipo.priceMin}-${ipo.priceMax}`,
            gmp: ipo.gmp || '+₹0',
            gmpPercentage: ipo.gmpValue || 0,
            subscriptionStatus: ipo.subscription || 'N/A',
            status: ipo.status === 'open' ? 'Open' : ipo.status === 'upcoming' ? 'Upcoming' : 'Closed'
          }));
      }
    } catch (apiError) {
      console.warn('API fetch failed, using fallback data:', apiError);
    }
    
    // Fallback to JSON file if API fails or returns no data
    if (trendingIPOs.length === 0) {
      const trendingResponse = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/homepage-trending-ipos.json`,
        { cache: 'no-store' }
      );
      if (trendingResponse.ok) {
        trendingIPOs = await trendingResponse.json();
      }
    }
    
    // Load other data from JSON files
    const [suggestions, quickAccessCards, marketStats] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/homepage-suggestions.json`, { cache: 'no-store' })
        .then(res => res.ok ? res.json() : []),
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/homepage-quick-access-cards.json`, { cache: 'no-store' })
        .then(res => res.ok ? res.json() : []),
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/homepage-market-stats.json`, { cache: 'no-store' })
        .then(res => res.ok ? res.json() : [])
    ]);
    
    return { suggestions, trendingIPOs, quickAccessCards, marketStats };
  } catch (error) {
    console.error('Error loading homepage data:', error);
    return { 
      suggestions: [], 
      trendingIPOs: [], 
      quickAccessCards: [], 
      marketStats: [] 
    };
  }
}

export default async function Homepage() {
  const { suggestions, trendingIPOs, quickAccessCards, marketStats } = await getHomepageData();
  
  // Calculate live IPO count from trending data
  const liveIpoCount = trendingIPOs.filter(ipo => ipo.status === 'Open').length;
  const marketStatus: 'open' | 'closed' = 'open';

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <HomepageInteractive
          liveIpoCount={liveIpoCount}
          marketStatus={marketStatus}
          suggestions={suggestions}
          trendingIPOs={trendingIPOs}
          quickAccessCards={quickAccessCards}
          marketStats={marketStats}
        />
      </div>
    </main>
  );
}