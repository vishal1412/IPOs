'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CalendarFiltersProps {
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedSegment: string;
  onSegmentChange: (segment: string) => void;
  showFilters: boolean;
  onToggleFilters: () => void;
}

const CalendarFilters = ({
  selectedStatus,
  onStatusChange,
  selectedSegment,
  onSegmentChange,
  showFilters,
  onToggleFilters,
}: CalendarFiltersProps) => {
  const statusOptions = [
    { value: 'all', label: 'All Status', color: 'bg-muted' },
    { value: 'upcoming', label: 'Upcoming', color: 'bg-trust-builder' },
    { value: 'open', label: 'Open', color: 'bg-success' },
    { value: 'closed', label: 'Closed', color: 'bg-warning' },
    { value: 'allotment', label: 'Allotment', color: 'bg-advisory-orange' },
    { value: 'listed', label: 'Listed', color: 'bg-primary' },
  ];

  const segmentOptions = [
    { value: 'all', label: 'All Segments' },
    { value: 'mainboard', label: 'Mainboard' },
    { value: 'sme', label: 'SME' },
  ];

  return (
    <div className="bg-card rounded-lg shadow-minimal mb-6">
      <button
        onClick={onToggleFilters}
        className="w-full flex items-center justify-between p-4 lg:p-6 hover:bg-surface transition-colors duration-300"
      >
        <div className="flex items-center gap-3">
          <Icon name="FunnelIcon" size={20} className="text-primary" />
          <span className="text-lg font-heading font-semibold text-text-primary">
            Filters
          </span>
        </div>
        <Icon
          name={showFilters ? 'ChevronUpIcon' : 'ChevronDownIcon'}
          size={20}
          className="text-text-secondary"
        />
      </button>

      {showFilters && (
        <div className="px-4 lg:px-6 pb-6 border-t border-border">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6">
            <div>
              <label className="block text-sm font-heading font-medium text-text-secondary mb-3">
                IPO Status
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {statusOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => onStatusChange(option.value)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-heading font-medium transition-all duration-300 ${
                      selectedStatus === option.value
                        ? 'bg-primary text-primary-foreground shadow-minimal'
                        : 'bg-surface text-text-secondary hover:bg-muted'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${option.color}`}></div>
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-heading font-medium text-text-secondary mb-3">
                Market Segment
              </label>
              <div className="grid grid-cols-3 gap-2">
                {segmentOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => onSegmentChange(option.value)}
                    className={`px-3 py-2 rounded-md text-sm font-heading font-medium transition-all duration-300 ${
                      selectedSegment === option.value
                        ? 'bg-primary text-primary-foreground shadow-minimal'
                        : 'bg-surface text-text-secondary hover:bg-muted'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarFilters;