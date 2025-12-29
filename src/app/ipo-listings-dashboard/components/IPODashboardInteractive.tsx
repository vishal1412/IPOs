'use client';

import React, { useState, useEffect } from 'react';
import IPOFilters from './IPOFilters';
import IPOStatsCards from './IPOStatsCards';
import BulkActions from './BulkActions';
import IPOTable from './IPOTable';
import Pagination from './Pagination';

interface IPOData {
  id: string;
  companyName: string;
  logo: string;
  logoAlt: string;
  priceRange: string;
  priceMin: number;
  priceMax: number;
  openDate: string;
  closeDate: string;
  listingDate: string;
  status: 'open' | 'upcoming' | 'closed' | 'listed';
  subscription: string;
  subscriptionValue: number;
  gmp: string;
  gmpValue: number;
  gmpTrend: 'up' | 'down' | 'neutral';
  segment: string;
  lotSize: string;
  exchange?: string;
  source?: string;
}

interface StatCard {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
  bgColor: string;
}

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const IPODashboardInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    status: 'all',
    priceRange: 'all',
    subscriptionLevel: 'all',
    segment: 'all',
    searchQuery: ''
  });
  const [selectedIPOs, setSelectedIPOs] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState<{key: string;direction: 'asc' | 'desc';}>({
    key: 'companyName',
    direction: 'asc'
  });
  const [mockIPOs, setMockIPOs] = useState<IPOData[]>([]);
  const [statsCards, setStatsCards] = useState<StatCard[]>([]);
  const [lastSync, setLastSync] = useState<string | null>(null);

  useEffect(() => {
    setIsHydrated(true);
    fetchIPOData();
  }, []);

  const fetchIPOData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(`${API_BASE_URL}/ipo/all`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`API responded with status: ${response.status}`);
      }

      const data = await response.json();
      
      // Transform API data to match frontend interface
      const transformedIPOs = transformAPIData(data);
      
      if (transformedIPOs.length > 0) {
        setMockIPOs(transformedIPOs);
        setError(null);
      } else {
        throw new Error('No IPO data received from API');
      }
      
      // Fetch stats
      try {
        const statsResponse = await fetch(`${API_BASE_URL}/ipo/stats/dashboard`);
        if (statsResponse.ok) {
          const stats = await statsResponse.json();
          setStatsCards(transformStatsData(stats));
          setLastSync(stats.lastUpdated || new Date().toISOString());
        }
      } catch (statsError) {
        console.warn('Stats fetch failed, using default stats');
      }
      
    } catch (apiError: any) {
      console.warn('API fetch failed, falling back to local data:', apiError.message);
      
      // Fallback to local JSON files
      try {
        const [iposResponse, statsResponse] = await Promise.all([
          fetch('/data/live-ipo-data.json'),
          fetch('/data/dashboard-stats.json')
        ]);

        if (iposResponse.ok && statsResponse.ok) {
          const ipos = await iposResponse.json();
          const stats = await statsResponse.json();
          
          setMockIPOs(Array.isArray(ipos) ? ipos : []);
          setStatsCards(Array.isArray(stats) ? stats : []);
          setError('Using cached data - Live API temporarily unavailable. Please try refreshing later.');
        } else {
          throw new Error('Failed to load fallback data');
        }
      } catch (fallbackError) {
        console.error('Fallback data loading failed:', fallbackError);
        setError('Failed to load IPO data. Please check your internet connection and try again.');
        setMockIPOs([]);
        setStatsCards([]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Transform API response to match frontend interface
  const transformAPIData = (apiData: any[]): IPOData[] => {
    if (!Array.isArray(apiData)) return [];
    
    return apiData.map((ipo: any) => ({
      id: ipo.id || ipo.symbol || String(Math.random()),
      companyName: ipo.companyName || ipo.name || 'Unknown',
      logo: ipo.logo || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      logoAlt: ipo.logoAlt || `${ipo.companyName || 'Company'} logo`,
      priceRange: ipo.priceRange || `₹${ipo.priceMin || 0}-₹${ipo.priceMax || 0}`,
      priceMin: ipo.priceMin || 0,
      priceMax: ipo.priceMax || 0,
      openDate: ipo.openDate || '',
      closeDate: ipo.closeDate || '',
      listingDate: ipo.listingDate || '',
      status: normalizeStatus(ipo.status),
      subscription: ipo.subscription || 'N/A',
      subscriptionValue: ipo.subscriptionValue || 0,
      gmp: ipo.gmp || '+₹0',
      gmpValue: ipo.gmpValue || 0,
      gmpTrend: ipo.gmpTrend || 'neutral',
      segment: ipo.segment || ipo.category || 'Mainboard',
      lotSize: ipo.lotSize || '0',
      exchange: ipo.exchange || ipo.source || 'Unknown',
      source: ipo.source || 'Unknown'
    }));
  };

  // Normalize status values from API
  const normalizeStatus = (status: string): 'open' | 'upcoming' | 'closed' | 'listed' => {
    const statusLower = (status || '').toLowerCase();
    if (statusLower === 'open') return 'open';
    if (statusLower === 'upcoming') return 'upcoming';
    if (statusLower === 'closed') return 'closed';
    if (statusLower === 'listed') return 'listed';
    return 'upcoming';
  };

  // Transform stats data
  const transformStatsData = (stats: any): StatCard[] => {
    return [
      {
        label: 'Total IPOs',
        value: String(stats.totalIPOs || 0),
        change: '+5 this week',
        trend: 'up' as const,
        icon: '📊',
        bgColor: 'bg-blue-50'
      },
      {
        label: 'Open IPOs',
        value: String(stats.openIPOs || 0),
        change: 'Active Now',
        trend: 'up' as const,
        icon: '🟢',
        bgColor: 'bg-green-50'
      },
      {
        label: 'Upcoming',
        value: String(stats.upcomingIPOs || 0),
        change: 'Next 30 days',
        trend: 'neutral' as const,
        icon: '📅',
        bgColor: 'bg-yellow-50'
      },
      {
        label: 'Listed',
        value: String(stats.listedIPOs || 0),
        change: 'This month',
        trend: 'up' as const,
        icon: '✅',
        bgColor: 'bg-purple-50'
      }
    ];
  };

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters((prev) => ({ ...prev, [filterType]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      status: 'all',
      priceRange: 'all',
      subscriptionLevel: 'all',
      segment: 'all',
      searchQuery: ''
    });
    setCurrentPage(1);
  };

  const handleSelectIPO = (id: string) => {
    setSelectedIPOs((prev) =>
      prev.includes(id) ? prev.filter((ipoId) => ipoId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIPOs.length === filteredIPOs.length) {
      setSelectedIPOs([]);
    } else {
      setSelectedIPOs(filteredIPOs.map((ipo) => ipo.id));
    }
  };

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleExport = () => {
    if (!isHydrated) return;
    alert(`Exporting ${selectedIPOs.length} IPO(s) to CSV...`);
  };

  const handleCompare = () => {
    if (!isHydrated) return;
    alert(`Comparing ${selectedIPOs.length} IPO(s)...`);
  };

  const handleAddToWatchlist = () => {
    if (!isHydrated) return;
    alert(`Added ${selectedIPOs.length} IPO(s) to watchlist!`);
  };

  const handleClearSelection = () => {
    setSelectedIPOs([]);
  };

  const handleRefresh = () => {
    fetchIPOData();
  };

  const filteredIPOs = mockIPOs.filter((ipo) => {
    if (filters.status !== 'all' && ipo.status !== filters.status) return false;

    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map((v) => parseInt(v.replace('+', '')));
      if (max) {
        if (ipo.priceMin < min || ipo.priceMax > max) return false;
      } else {
        if (ipo.priceMin < min) return false;
      }
    }

    if (filters.subscriptionLevel !== 'all') {
      if (filters.subscriptionLevel === 'undersubscribed' && ipo.subscriptionValue >= 1)
        return false;
      if (filters.subscriptionLevel === '1-5') {
        if (ipo.subscriptionValue < 1 || ipo.subscriptionValue > 5) return false;
      }
      if (filters.subscriptionLevel === '5-10') {
        if (ipo.subscriptionValue < 5 || ipo.subscriptionValue > 10) return false;
      }
      if (filters.subscriptionLevel === '10+' && ipo.subscriptionValue < 10) return false;
    }

    if (filters.segment !== 'all' && ipo.segment !== filters.segment) return false;

    if (
      filters.searchQuery &&
      !ipo.companyName.toLowerCase().includes(filters.searchQuery.toLowerCase())
    )
      return false;

    return true;
  });

  const sortedIPOs = [...filteredIPOs].sort((a, b) => {
    const aValue = a[sortConfig.key as keyof IPOData];
    const bValue = b[sortConfig.key as keyof IPOData];

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortConfig.direction === 'asc' ?
        aValue.localeCompare(bValue) :
        bValue.localeCompare(aValue);
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
    }

    return 0;
  });

  const totalPages = Math.ceil(sortedIPOs.length / itemsPerPage);
  const paginatedIPOs = sortedIPOs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="w-full pt-24 pb-12 px-4 lg:px-8">
          <div className="animate-pulse space-y-6">
            <div className="h-32 bg-surface rounded-lg"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) =>
                <div key={i} className="h-32 bg-surface rounded-lg"></div>
              )}
            </div>
            <div className="h-96 bg-surface rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pt-24 pb-12 px-4 lg:px-8">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary mb-2">
              IPO Listings Dashboard
            </h1>
            <p className="text-text-secondary">
              Real-time tracking and comprehensive analysis of all IPOs in the Indian market
            </p>
            {lastSync && (
              <p className="text-xs text-text-secondary mt-1">
                Last updated: {new Date(lastSync).toLocaleString()}
              </p>
            )}
          </div>
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className={isLoading ? 'animate-spin' : ''}>🔄</span>
            {isLoading ? 'Refreshing...' : 'Refresh Data'}
          </button>
        </div>
        
        {error && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-2">
            <span className="text-yellow-600">⚠️</span>
            <p className="text-sm text-yellow-800">{error}</p>
          </div>
        )}
      </div>

      {isLoading && mockIPOs.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin text-4xl mb-4">⏳</div>
            <p className="text-text-secondary">Loading IPO data from NSE and BSE...</p>
          </div>
        </div>
      ) : (
        <>
          <IPOStatsCards stats={statsCards} />

          <IPOFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />

          <BulkActions
            selectedCount={selectedIPOs.length}
            onExport={handleExport}
            onCompare={handleCompare}
            onAddToWatchlist={handleAddToWatchlist}
            onClearSelection={handleClearSelection}
          />

          <IPOTable
            ipos={paginatedIPOs}
            selectedIPOs={selectedIPOs}
            onSelectIPO={handleSelectIPO}
            onSelectAll={handleSelectAll}
            sortConfig={sortConfig}
            onSort={handleSort}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={sortedIPOs.length}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={(items) => {
              setItemsPerPage(items);
              setCurrentPage(1);
            }}
          />
        </>
      )}
    </div>
  );
};

export default IPODashboardInteractive;