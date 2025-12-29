'use client';

import React, { useState, useEffect } from 'react';
import AdminHeader from './AdminHeader';
import DataOverridesSection from './DataOverridesSection';
import GMPManagementSection from './GMPManagementSection';
import SubscriptionManagementSection from './SubscriptionManagementSection';
import SyncControlSection from './SyncControlSection';
import AdminStatsCards from './AdminStatsCards';

interface AdminStats {
  totalIPOs: number;
  activeOverrides: number;
  lastSyncTime: string;
  pendingUpdates: number;
}

export default function AdminDashboardInteractive() {
  const [activeTab, setActiveTab] = useState<'overrides' | 'gmp' | 'subscription' | 'sync'>('overrides');
  const [stats, setStats] = useState<AdminStats>({
    totalIPOs: 0,
    activeOverrides: 0,
    lastSyncTime: '',
    pendingUpdates: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminStats();
  }, []);

  const fetchAdminStats = async () => {
    try {
      const [iposRes, overridesRes] = await Promise.all([
        fetch('/api/ipo/all'),
        fetch('/api/admin/overrides'),
      ]);

      const ipos = await iposRes.json();
      const overrides = await overridesRes.json();

      setStats({
        totalIPOs: ipos?.length || 0,
        activeOverrides: overrides?.length || 0,
        lastSyncTime: new Date().toISOString(),
        pendingUpdates: 0,
      });
    } catch (error) {
      console.error('Error fetching admin stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDataUpdate = () => {
    fetchAdminStats();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AdminStatsCards stats={stats} />

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('overrides')}
                className={`px-6 py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'overrides' ?'border-blue-600 text-blue-600' :'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Data Overrides
              </button>
              <button
                onClick={() => setActiveTab('gmp')}
                className={`px-6 py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'gmp' ?'border-blue-600 text-blue-600' :'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                GMP Management
              </button>
              <button
                onClick={() => setActiveTab('subscription')}
                className={`px-6 py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'subscription' ?'border-blue-600 text-blue-600' :'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Subscription Status
              </button>
              <button
                onClick={() => setActiveTab('sync')}
                className={`px-6 py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'sync' ?'border-blue-600 text-blue-600' :'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Sync Control
              </button>
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          {activeTab === 'overrides' && <DataOverridesSection onUpdate={handleDataUpdate} />}
          {activeTab === 'gmp' && <GMPManagementSection onUpdate={handleDataUpdate} />}
          {activeTab === 'subscription' && <SubscriptionManagementSection onUpdate={handleDataUpdate} />}
          {activeTab === 'sync' && <SyncControlSection onUpdate={handleDataUpdate} />}
        </div>
      </div>
    </div>
  );
}