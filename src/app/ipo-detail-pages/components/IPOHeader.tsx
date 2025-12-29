'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface IPOHeaderProps {
  companyName: string;
  logo: string;
  logoAlt: string;
  sector: string;
  exchange: string;
  status: 'Open' | 'Upcoming' | 'Closed' | 'Listed';
  onBookmark: () => void;
  isBookmarked: boolean;
  onShare: () => void;
}

const IPOHeader: React.FC<IPOHeaderProps> = ({
  companyName,
  logo,
  logoAlt,
  sector,
  exchange,
  status,
  onBookmark,
  isBookmarked,
  onShare,
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'Open':
        return 'bg-success/10 text-success border-success/20';
      case 'Upcoming':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'Closed':
        return 'bg-muted text-muted-foreground border-border';
      case 'Listed':
        return 'bg-primary/10 text-primary border-primary/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface flex-shrink-0 border border-border">
            <AppImage
              src={logo}
              alt={logoAlt}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl lg:text-3xl font-heading font-bold text-text-primary mb-2">
              {companyName}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="flex items-center gap-1.5 text-text-secondary">
                <Icon name="BuildingOfficeIcon" size={16} />
                {sector}
              </span>
              <span className="text-border">•</span>
              <span className="flex items-center gap-1.5 text-text-secondary">
                <Icon name="ChartBarIcon" size={16} />
                {exchange}
              </span>
              <span className="text-border">•</span>
              <span className={`px-3 py-1 rounded-full text-xs font-mono font-medium border ${getStatusColor()}`}>
                {status}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onBookmark}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-md border transition-all duration-300 ${
              isBookmarked
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-card text-text-secondary border-border hover:bg-surface'
            }`}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
          >
            <Icon name={isBookmarked ? 'BookmarkIcon' : 'BookmarkIcon'} size={18} variant={isBookmarked ? 'solid' : 'outline'} />
            <span className="text-sm font-heading font-medium hidden sm:inline">
              {isBookmarked ? 'Saved' : 'Save'}
            </span>
          </button>
          <button
            onClick={onShare}
            className="flex items-center gap-2 px-4 py-2.5 rounded-md border bg-card text-text-secondary border-border hover:bg-surface transition-all duration-300"
            aria-label="Share IPO details"
          >
            <Icon name="ShareIcon" size={18} />
            <span className="text-sm font-heading font-medium hidden sm:inline">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default IPOHeader;