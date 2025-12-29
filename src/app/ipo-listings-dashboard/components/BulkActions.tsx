'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface BulkActionsProps {
  selectedCount: number;
  onExport: () => void;
  onCompare: () => void;
  onAddToWatchlist: () => void;
  onClearSelection: () => void;
}

const BulkActions = ({
  selectedCount,
  onExport,
  onCompare,
  onAddToWatchlist,
  onClearSelection,
}: BulkActionsProps) => {
  if (selectedCount === 0) return null;

  return (
    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
            <span className="text-sm font-bold">{selectedCount}</span>
          </div>
          <p className="text-sm font-medium text-text-primary">
            {selectedCount} IPO{selectedCount > 1 ? 's' : ''} selected
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onExport}
            className="flex items-center space-x-2 px-4 py-2 bg-white border border-border rounded-md text-sm font-medium text-text-primary hover:bg-surface transition-colors duration-300"
          >
            <Icon name="ArrowDownTrayIcon" size={16} />
            <span>Export</span>
          </button>

          <button
            onClick={onCompare}
            disabled={selectedCount < 2}
            className="flex items-center space-x-2 px-4 py-2 bg-white border border-border rounded-md text-sm font-medium text-text-primary hover:bg-surface transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon name="ArrowsRightLeftIcon" size={16} />
            <span>Compare</span>
          </button>

          <button
            onClick={onAddToWatchlist}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors duration-300"
          >
            <Icon name="StarIcon" size={16} />
            <span>Add to Watchlist</span>
          </button>

          <button
            onClick={onClearSelection}
            className="p-2 rounded-md hover:bg-error/10 text-error transition-colors duration-300"
            title="Clear Selection"
          >
            <Icon name="XMarkIcon" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;