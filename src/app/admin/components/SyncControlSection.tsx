'use client';

import React, { useState } from 'react';

interface SyncControlSectionProps {
  onUpdate: () => void;
}

export default function SyncControlSection({ onUpdate }: SyncControlSectionProps) {
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleManualSync = async () => {
    setSyncing(true);
    setSyncResult(null);

    try {
      const response = await fetch('/api/admin/sync', {
        method: 'POST',
      });

      if (response.ok) {
        const data = await response.json();
        setSyncResult({ success: true, message: data.message });
        onUpdate();
      } else {
        setSyncResult({ success: false, message: 'Sync failed. Please try again.' });
      }
    } catch (error) {
      console.error('Error syncing data:', error);
      setSyncResult({ success: false, message: 'Network error. Please check your connection.' });
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Data Synchronization Control</h2>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-medium text-blue-900 mb-2">About Data Sync</h3>
        <p className="text-sm text-blue-700 mb-4">
          The data synchronization process fetches the latest IPO data from NSE India and BSE India APIs,
          applies your GMP overrides and admin configurations, and updates all data files used by the website.
        </p>
        <ul className="text-sm text-blue-700 space-y-2">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Automatic sync runs every 6 hours</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Manual sync can be triggered using the button below</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>All overrides and manual configurations are preserved during sync</span>
          </li>
        </ul>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Manual Data Sync</h3>
        <p className="text-sm text-gray-600 mb-6">
          Trigger a manual synchronization to fetch the latest data from NSE and BSE immediately.
          This may take a few minutes to complete.
        </p>

        <button
          onClick={handleManualSync}
          disabled={syncing}
          className={`px-6 py-3 rounded-lg font-medium ${
            syncing
              ? 'bg-gray-400 cursor-not-allowed' :'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {syncing ? (
            <span className="flex items-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Syncing Data...
            </span>
          ) : (
            'Trigger Manual Sync'
          )}
        </button>

        {syncResult && (
          <div
            className={`mt-4 p-4 rounded-lg ${
              syncResult.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
            }`}
          >
            <p
              className={`text-sm font-medium ${
                syncResult.success ? 'text-green-800' : 'text-red-800'
              }`}
            >
              {syncResult.message}
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-yellow-900 mb-2">⚠️ Important Notes</h3>
        <ul className="text-sm text-yellow-700 space-y-2">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Data sync requires active internet connection to fetch from NSE and BSE APIs</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>If API endpoints are unavailable, the sync will use cached data</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Your manual overrides will always take precedence over API data</span>
          </li>
        </ul>
      </div>
    </div>
  );
}