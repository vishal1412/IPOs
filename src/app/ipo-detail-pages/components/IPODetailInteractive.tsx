'use client';

import React, { useState, useEffect } from 'react';
import IPOHeader from './IPOHeader';
import KeyMetrics from './KeyMetrics';
import GMPTracker from './GMPTracker';
import CompanyProfile from './CompanyProfile';
import FinancialHighlights from './FinancialHighlights';
import IPODetails from './IPODetails';
import SubscriptionStatus from './SubscriptionStatus';
import DocumentsSection from './DocumentsSection';
import RelatedIPOs from './RelatedIPOs';
import PriceAlertModal from './PriceAlertModal';
import Icon from '@/components/ui/AppIcon';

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

interface IPODetailInteractiveProps {
  ipoData: IPOData;
  metrics: any[];
  gmpHistoricalData: any[];
  financialData: any[];
  subscriptionCategories: any[];
  documents: any[];
  relatedIPOs: any[];
}

const IPODetailInteractive: React.FC<IPODetailInteractiveProps> = ({
  ipoData,
  metrics,
  gmpHistoricalData,
  financialData,
  subscriptionCategories,
  documents,
  relatedIPOs,
}) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isPriceAlertOpen, setIsPriceAlertOpen] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleBookmark = () => {
    if (!isHydrated) return;
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = () => {
    if (!isHydrated) return;
    if (navigator.share) {
      navigator.share({
        title: `${ipoData.companyName} IPO Details`,
        text: `Check out ${ipoData.companyName} IPO on IPO Tracker Pro`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-card rounded-lg shadow-minimal p-6 mb-6 animate-pulse">
            <div className="h-8 bg-surface rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-surface rounded w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <IPOHeader
          companyName={ipoData.companyName}
          logo={ipoData.logo}
          logoAlt={ipoData.logoAlt}
          sector={ipoData.sector}
          exchange={ipoData.exchange}
          status={ipoData.status}
          onBookmark={handleBookmark}
          isBookmarked={isBookmarked}
          onShare={handleShare}
        />

        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={() => setIsPriceAlertOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-advisory-orange text-advisory-orange-foreground hover:bg-advisory-orange/90 transition-all duration-300 font-heading font-semibold"
          >
            <Icon name="BellAlertIcon" size={18} />
            Set Price Alert
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-md border border-border bg-card text-text-secondary hover:bg-surface transition-all duration-300">
            <Icon name="ArrowPathIcon" size={18} />
            Compare IPOs
          </button>
        </div>

        <KeyMetrics metrics={metrics} />

        <GMPTracker
          currentGMP={ipoData.currentGMP}
          gmpPercentage={ipoData.gmpPercentage}
          trend={ipoData.gmpTrend}
          lastUpdated={ipoData.lastUpdated}
          historicalData={gmpHistoricalData}
        />

        <SubscriptionStatus
          overallSubscription={ipoData.overallSubscription}
          categories={subscriptionCategories}
          lastUpdated={ipoData.lastUpdated}
        />

        <CompanyProfile
          about={ipoData.about}
          founded={ipoData.founded}
          headquarters={ipoData.headquarters}
          employees={ipoData.employees}
          website={ipoData.website}
          ceo={ipoData.ceo}
        />

        <FinancialHighlights
          financialData={financialData}
          peRatio={ipoData.peRatio}
          roe={ipoData.roe}
          debtToEquity={ipoData.debtToEquity}
          currentRatio={ipoData.currentRatio}
        />

        <IPODetails
          issueSize={ipoData.issueSize}
          priceRange={ipoData.priceRange}
          lotSize={ipoData.lotSize}
          openDate={ipoData.openDate}
          closeDate={ipoData.closeDate}
          listingDate={ipoData.listingDate}
          issueType={ipoData.issueType}
          faceValue={ipoData.faceValue}
          leadManagers={ipoData.leadManagers}
          registrar={ipoData.registrar}
        />

        <DocumentsSection documents={documents} />

        <RelatedIPOs ipos={relatedIPOs} />

        <PriceAlertModal
          isOpen={isPriceAlertOpen}
          onClose={() => setIsPriceAlertOpen(false)}
          companyName={ipoData.companyName}
        />
      </div>
    </div>
  );
};

export default IPODetailInteractive;