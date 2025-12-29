'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';


interface IPOData {
  id: string;
  companyName: string;
  logo: string;
  logoAlt: string;
  priceRange: string;
  openDate: string;
  closeDate: string;
  listingDate: string;
  status: 'open' | 'upcoming' | 'closed' | 'listed';
  subscription: string;
  gmp: string;
  gmpTrend: 'up' | 'down' | 'neutral';
  segment: string;
  lotSize: string;
  exchange?: string;
}

interface IPOTableRowProps {
  ipo: IPOData;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const IPOTableRow = ({ ipo, isSelected, onSelect }: IPOTableRowProps) => {
  const getStatusColor = (status: string) => {
    const statusConfig = {
      open: { bg: 'bg-success/10', text: 'text-success', label: 'Open' },
      upcoming: { bg: 'bg-primary/10', text: 'text-primary', label: 'Upcoming' },
      closed: { bg: 'bg-warning/10', text: 'text-warning', label: 'Closed' },
      listed: { bg: 'bg-text-secondary/10', text: 'text-text-secondary', label: 'Listed' },
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <span
        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
      >
        {config.label}
      </span>
    );
  };

  const getTrendColor = (trend: string) => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-neutral';
  };

  const getExchangeBadgeColor = (exchange?: string) => {
    if (!exchange) return 'bg-gray-100 text-gray-600';
    const exchangeUpper = exchange.toUpperCase();
    if (exchangeUpper.includes('NSE')) return 'bg-blue-100 text-blue-700';
    if (exchangeUpper.includes('BSE')) return 'bg-green-100 text-green-700';
    return 'bg-purple-100 text-purple-700';
  };

  return (
    <tr className="hover:bg-surface-hover transition-colors">
      <td className="px-6 py-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(ipo.id)}
          className="w-4 h-4 text-primary rounded focus:ring-primary"
        />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <img
            src={ipo.logo}
            alt={ipo.logoAlt}
            className="w-10 h-10 rounded-full object-cover"
            loading="lazy"
          />
          <div>
            <div className="font-medium text-text-primary">{ipo.companyName}</div>
            <div className="text-xs text-text-secondary">{ipo.segment}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        {ipo.exchange ? (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getExchangeBadgeColor(ipo.exchange)}`}>
            {ipo.exchange.toUpperCase()}
          </span>
        ) : (
          <span className="text-text-secondary text-sm">-</span>
        )}
      </td>
      <td className="px-6 py-4">
        <p className="font-mono text-sm font-medium text-text-primary">{ipo.priceRange}</p>
      </td>
      <td className="px-6 py-4">
        <div className="space-y-1">
          <p className="text-sm text-text-primary">{ipo.openDate}</p>
          <p className="text-xs text-text-secondary">to {ipo.closeDate}</p>
        </div>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-text-primary">{ipo.listingDate}</p>
      </td>
      <td className="px-6 py-4">{getStatusColor(ipo.status)}</td>
      <td className="px-6 py-4">
        <p className="font-mono text-sm font-semibold text-text-primary">{ipo.subscription}</p>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center space-x-2">
          <p className="font-mono text-sm font-semibold text-text-primary">{ipo.gmp}</p>
          {ipo.gmpTrend === 'up' && (
            <Icon name="ArrowTrendingUpIcon" size={16} className={getTrendColor(ipo.gmpTrend)} />
          )}
          {ipo.gmpTrend === 'down' && (
            <Icon name="ArrowTrendingDownIcon" size={16} className={getTrendColor(ipo.gmpTrend)} />
          )}
        </div>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-text-primary">{ipo.lotSize}</p>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center space-x-2">
          <Link
            href={`/ipo-detail-pages?id=${ipo.id}`}
            className="p-2 rounded-md hover:bg-primary/10 text-primary transition-colors duration-300"
            title="View Details"
          >
            <Icon name="EyeIcon" size={18} />
          </Link>
          <button
            className="p-2 rounded-md hover:bg-warning/10 text-warning transition-colors duration-300"
            title="Add to Watchlist"
          >
            <Icon name="StarIcon" size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default IPOTableRow;