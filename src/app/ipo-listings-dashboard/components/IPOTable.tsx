'use client';

import React from 'react';

import IPOTableRow from './IPOTableRow';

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
}

interface IPOTableProps {
  ipos: IPOData[];
  selectedIPOs: string[];
  onSelectIPO: (id: string) => void;
  onSelectAll: () => void;
  sortConfig: { key: string; direction: 'asc' | 'desc' };
  onSort: (key: string) => void;
}

const columns = [
  { key: 'priceRange', label: 'Price Range', sortable: true },
  { key: 'openDate', label: 'Open Date', sortable: true },
  { key: 'closeDate', label: 'Close Date', sortable: true },
  { key: 'listingDate', label: 'Listing Date', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'subscription', label: 'Subscription', sortable: true },
  { key: 'gmp', label: 'GMP', sortable: true },
  { key: 'segment', label: 'Segment', sortable: false },
  { key: 'lotSize', label: 'Lot Size', sortable: true },
];

const IPOTable = ({
  ipos,
  selectedIPOs,
  onSelectIPO,
  onSelectAll,
  sortConfig,
  onSort,
}: IPOTableProps) => {
  const isAllSelected = ipos.length > 0 && selectedIPOs.length === ipos.length;

  const getSortIcon = (key: string) => {
    if (sortConfig.key !== key) {
      return <span className="text-text-secondary opacity-30">↕</span>;
    }
    return (
      <span className="text-primary">
        {sortConfig.direction === 'asc' ? '↑' : '↓'}
      </span>
    );
  };

  return (
    <div className="bg-surface rounded-lg shadow-sm overflow-hidden mb-6">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-surface-dark border-b border-border">
            <tr>
              <th className="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={onSelectAll}
                  className="w-4 h-4 text-primary rounded focus:ring-primary"
                />
              </th>
              <th
                className="px-6 py-4 text-left text-sm font-semibold text-text-primary cursor-pointer hover:bg-surface-hover"
                onClick={() => onSort('companyName')}
              >
                <div className="flex items-center gap-2">
                  Company
                  {sortConfig.key === 'companyName' && (
                    <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-text-primary">
                Exchange
              </th>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-4 text-left">
                  {column.sortable ? (
                    <button
                      onClick={() => onSort(column.key)}
                      className="flex items-center space-x-1 text-xs font-heading font-semibold text-text-secondary uppercase tracking-wider hover:text-primary transition-colors duration-300"
                    >
                      <span>{column.label}</span>
                      {getSortIcon(column.key)}
                    </button>
                  ) : (
                    <span className="text-xs font-heading font-semibold text-text-secondary uppercase tracking-wider">
                      {column.label}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {ipos.map((ipo) => (
              <IPOTableRow
                key={ipo.id}
                ipo={ipo}
                isSelected={selectedIPOs.includes(ipo.id)}
                onSelect={onSelectIPO}
              />
            ))}
          </tbody>
        </table>
      </div>

      {ipos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary text-lg">
            No IPO data available. The backend server may be offline or NSE/BSE APIs are not responding.
          </p>
          <p className="text-text-secondary text-sm mt-2">
            Please ensure the backend server is running on port 5000.
          </p>
        </div>
      )}
    </div>
  );
};

export default IPOTable;