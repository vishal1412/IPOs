'use client';

import React, { useState, useEffect } from 'react';

interface GMPData {
  symbol: string;
  gmp: number;
  expectedListing: number;
  source: string;
  lastUpdated: string;
}

interface GMPManagementSectionProps {
  onUpdate: () => void;
}

export default function GMPManagementSection({ onUpdate }: GMPManagementSectionProps) {
  const [gmpList, setGmpList] = useState<GMPData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingGMP, setEditingGMP] = useState<GMPData | null>(null);
  const [formData, setFormData] = useState({
    symbol: '',
    gmp: 0,
    expectedListing: 0,
    source: 'Manual',
  });

  useEffect(() => {
    fetchGMPData();
  }, []);

  const fetchGMPData = async () => {
    try {
      const response = await fetch('/data/gmp-overrides.json');
      const data = await response.json();
      setGmpList(data || []);
    } catch (error) {
      console.error('Error fetching GMP data:', error);
      setGmpList([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/admin/gmp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setShowModal(false);
        setEditingGMP(null);
        setFormData({ symbol: '', gmp: 0, expectedListing: 0, source: 'Manual' });
        await fetchGMPData();
        onUpdate();
      }
    } catch (error) {
      console.error('Error updating GMP:', error);
    }
  };

  const handleEdit = (gmp: GMPData) => {
    setEditingGMP(gmp);
    setFormData({
      symbol: gmp.symbol,
      gmp: gmp.gmp,
      expectedListing: gmp.expectedListing,
      source: gmp.source,
    });
    setShowModal(true);
  };

  if (loading) {
    return <div className="text-center py-8">Loading GMP data...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">GMP Management</h2>
        <button
          onClick={() => {
            setEditingGMP(null);
            setFormData({ symbol: '', gmp: 0, expectedListing: 0, source: 'Manual' });
            setShowModal(true);
          }}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
        >
          Add GMP Data
        </button>
      </div>

      {gmpList.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No GMP data available. Click "Add GMP Data" to create an entry.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Symbol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">GMP (₹)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expected Listing</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Updated</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {gmpList.map((gmp) => (
                <tr key={gmp.symbol}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {gmp.symbol}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className="font-semibold text-green-600">₹{gmp.gmp}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {gmp.expectedListing > 0 ? `+${gmp.expectedListing}%` : `${gmp.expectedListing}%`}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{gmp.source}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(gmp.lastUpdated).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={() => handleEdit(gmp)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* GMP Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">
              {editingGMP ? 'Edit GMP Data' : 'Add GMP Data'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Symbol</label>
                  <input
                    type="text"
                    required
                    value={formData.symbol}
                    onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    disabled={!!editingGMP}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">GMP (₹)</label>
                  <input
                    type="number"
                    required
                    value={formData.gmp}
                    onChange={(e) => setFormData({ ...formData, gmp: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expected Listing Gain (%)
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.expectedListing}
                    onChange={(e) => setFormData({ ...formData, expectedListing: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
                  <input
                    type="text"
                    required
                    value={formData.source}
                    onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingGMP ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}