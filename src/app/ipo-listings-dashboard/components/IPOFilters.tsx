'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface IPOFiltersProps {
  filters: {
    status: string;
    priceRange: string;
    subscriptionLevel: string;
    segment: string;
    searchQuery: string;
  };
  onFilterChange: (filterType: string, value: string) => void;
  onClearFilters: () => void;
}

const IPOFilters = ({ filters, onFilterChange, onClearFilters }: IPOFiltersProps) => {
  const hasActiveFilters = Object.values(filters).some(value => value !== '' && value !== 'all');

  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-heading font-semibold text-text-primary flex items-center space-x-2">
          <Icon name="FunnelIcon" size={20} className="text-primary" />
          <span>Advanced Filters</span>
        </h2>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center space-x-1 text-sm text-error hover:text-error/80 transition-colors duration-300"
          >
            <Icon name="XMarkIcon" size={16} />
            <span>Clear All</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="relative">
          <label className="block text-xs font-medium text-text-secondary mb-1.5">
            Search IPO
          </label>
          <div className="relative">
            <Icon
              name="MagnifyingGlassIcon"
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onFilterChange('searchQuery', e.target.value)}
              placeholder="Company name..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">
            IPO Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-white"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="upcoming">Upcoming</option>
            <option value="closed">Closed</option>
            <option value="listed">Listed</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">
            Price Range
          </label>
          <select
            value={filters.priceRange}
            onChange={(e) => onFilterChange('priceRange', e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-white"
          >
            <option value="all">All Ranges</option>
            <option value="0-100">₹0 - ₹100</option>
            <option value="100-500">₹100 - ₹500</option>
            <option value="500-1000">₹500 - ₹1,000</option>
            <option value="1000+">₹1,000+</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">
            Subscription Level
          </label>
          <select
            value={filters.subscriptionLevel}
            onChange={(e) => onFilterChange('subscriptionLevel', e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-white"
          >
            <option value="all">All Levels</option>
            <option value="undersubscribed">Under Subscribed</option>
            <option value="1-5">1x - 5x</option>
            <option value="5-10">5x - 10x</option>
            <option value="10+">10x+</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">
            Market Segment
          </label>
          <select
            value={filters.segment}
            onChange={(e) => onFilterChange('segment', e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-white"
          >
            <option value="all">All Segments</option>
            <option value="mainboard">Mainboard</option>
            <option value="sme">SME</option>
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-4 flex items-center space-x-2 text-xs text-text-secondary">
          <Icon name="InformationCircleIcon" size={16} className="text-primary" />
          <span>Active filters applied. Showing filtered results.</span>
        </div>
      )}
    </div>
  );
};

export default IPOFilters;