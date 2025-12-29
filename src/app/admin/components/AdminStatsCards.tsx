'use client';

import React from 'react';

interface AdminStats {
  totalIPOs: number;
  activeOverrides: number;
  lastSyncTime: string;
  pendingUpdates: number;
}

interface AdminStatsCardsProps {
  stats: AdminStats;
}

export default function AdminStatsCards({ stats }: AdminStatsCardsProps) {
  const formatTime = (isoString: string) => {
    if (!isoString) return 'Never';
    const date = new Date(isoString);
    return date.toLocaleString();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-600">
        <div className="text-sm font-medium text-gray-500">Total IPOs</div>
        <div className="mt-2 text-3xl font-bold text-gray-900">{stats.totalIPOs}</div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-600">
        <div className="text-sm font-medium text-gray-500">Active Overrides</div>
        <div className="mt-2 text-3xl font-bold text-gray-900">{stats.activeOverrides}</div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-yellow-600">
        <div className="text-sm font-medium text-gray-500">Pending Updates</div>
        <div className="mt-2 text-3xl font-bold text-gray-900">{stats.pendingUpdates}</div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-purple-600">
        <div className="text-sm font-medium text-gray-500">Last Sync</div>
        <div className="mt-2 text-sm font-medium text-gray-900">{formatTime(stats.lastSyncTime)}</div>
      </div>
    </div>
  );
}