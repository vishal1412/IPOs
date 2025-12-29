'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface RelatedIPO {
  id: string;
  name: string;
  logo: string;
  logoAlt: string;
  sector: string;
  status: 'Open' | 'Upcoming' | 'Closed';
  gmp: string;
  subscription: string;
}

interface RelatedIPOsProps {
  ipos: RelatedIPO[];
}

const RelatedIPOs: React.FC<RelatedIPOsProps> = ({ ipos }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open':
        return 'bg-success/10 text-success border-success/20';
      case 'Upcoming':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'Closed':
        return 'bg-muted text-muted-foreground border-border';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <h2 className="text-xl font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
        <Icon name="RectangleStackIcon" size={24} />
        Related IPOs
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ipos.map((ipo) => (
          <Link
            key={ipo.id}
            href={`/ipo-detail-pages?id=${ipo.id}`}
            className="bg-surface rounded-lg p-4 border border-border hover:border-primary/30 hover:shadow-minimal transition-all duration-300"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-card flex-shrink-0 border border-border">
                <AppImage
                  src={ipo.logo}
                  alt={ipo.logoAlt}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-heading font-semibold text-text-primary mb-1 truncate">
                  {ipo.name}
                </h3>
                <p className="text-sm text-text-secondary truncate">{ipo.sector}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mb-3">
              <span className={`px-2 py-1 rounded-full text-xs font-mono font-medium border ${getStatusColor(ipo.status)}`}>
                {ipo.status}
              </span>
              <span className="text-sm font-mono text-text-secondary">
                GMP: <span className="font-semibold text-primary">{ipo.gmp}</span>
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">Subscription</span>
              <span className="font-heading font-semibold text-text-primary">{ipo.subscription}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedIPOs;