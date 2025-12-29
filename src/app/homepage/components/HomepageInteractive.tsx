'use client';

import React from 'react';
import HeroSection from './HeroSection';
import QuickSearchBar from './QuickSearchBar';
import TrendingIPOsCarousel from './TrendingIPOsCarousel';
import QuickAccessCards from './QuickAccessCards';
import MarketInsights from './MarketInsights';
import AdvisoryBanner from './AdvisoryBanner';
import Footer from './Footer';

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

interface HomepageInteractiveProps {
  liveIpoCount: number;
  marketStatus: 'open' | 'closed';
  suggestions: IPOSuggestion[];
  trendingIPOs: TrendingIPO[];
  quickAccessCards: QuickAccessCard[];
  marketStats: MarketStat[];
}

const HomepageInteractive = ({
  liveIpoCount,
  marketStatus,
  suggestions,
  trendingIPOs,
  quickAccessCards,
  marketStats,
}: HomepageInteractiveProps) => {
  return (
    <>
      <HeroSection liveIpoCount={liveIpoCount} marketStatus={marketStatus} />
      
      <div className="py-8 bg-background">
        <QuickSearchBar suggestions={suggestions} />
      </div>

      <TrendingIPOsCarousel trendingIPOs={trendingIPOs} />
      
      <QuickAccessCards cards={quickAccessCards} />
      
      <MarketInsights stats={marketStats} />
      
      <AdvisoryBanner />
      
      <Footer />
    </>
  );
};

export default HomepageInteractive;