'use client';

import React, { useState, useEffect } from 'react';

interface SubscriptionData {
  symbol: string;
  retail: number;
  qib: number;
  nii: number;
  total: number;
  lastUpdated: string;
}

interface SubscriptionManagementSectionProps {
  onUpdate: () => void;
}

export default function SubscriptionManagementSection({ onUpdate }: SubscriptionManagementSectionProps) {
  const [subscriptions, setSubscriptions] = useState<SubscriptionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSub, setEditingSub] = useState<SubscriptionData | null>(null);
  const [formData, setFormData] = useState({
    symbol: '',
    retail: 0,
    qib: 0,
    nii: 0,
    total: 0,
  });

  useEffect(() => {
    fetchSubscriptionData();
  }, []);

  useEffect(() => {
    // Auto-calculate total
    const total = (formData.retail + formData.qib + formData.nii) / 3;
    setFormData((prev) => ({ ...prev, total }));
  }, [formData.retail, formData.qib, formData.nii]);

  const fetchSubscriptionData = async () => {
    try {
      const response = await fetch('/data/subscription-status.json');
      const data = await response.json();
      setSubscriptions(data || []);
    } catch (error) {
      console.error('Error fetching subscription data:', error);
      setSubscriptions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/admin/subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setShowModal(false);
        setEditingSub(null);
        setFormData({ symbol: '', retail: 0, qib: 0, nii: 0, total: 0 });
        await fetchSubscriptionData();
        onUpdate();
      }
    } catch (error) {
      console.error('Error updating subscription:', error);
    }
  };

  const handleEdit = (sub: SubscriptionData) => {
    setEditingSub(sub);
    setFormData({
      symbol: sub.symbol,
      retail: sub.retail,
      qib: sub.qib,
      nii: sub.nii,
      total: sub.total,
    });
    setShowModal(true);
  };

  const getSubscriptionColor = (value: number) => {
    if (value >= 10) return 'text-green-600 font-semibold';
    if (value >= 1) return 'text-blue-600 font-semibold';
    return 'text-gray-600';
  };

  if (loading) {
    return <div className="text-center py-8">Loading subscription data...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Subscription Status Management</h2>
        <button
          onClick={() => {
            setEditingSub(null);
            setFormData({ symbol: '', retail: 0, qib: 0, nii: 0, total: 0 });
            setShowModal(true);
          }}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
        >
          Add Subscription Data
        </button>
      </div>

      {subscriptions.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No subscription data available. Click "Add Subscription Data" to create an entry.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Symbol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Retail</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">QIB</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">NII</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Updated</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {subscriptions.map((sub) => (
                <tr key={sub.symbol}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {sub.symbol}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={getSubscriptionColor(sub.retail)}>{sub.retail}x</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={getSubscriptionColor(sub.qib)}>{sub.qib}x</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={getSubscriptionColor(sub.nii)}>{sub.nii}x</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={getSubscriptionColor(sub.total)}>{sub.total.toFixed(2)}x</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(sub.lastUpdated).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={() => handleEdit(sub)}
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

      {/* Subscription Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">
              {editingSub ? 'Edit Subscription Data' : 'Add Subscription Data'}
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
                    disabled={!!editingSub}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Retail (times)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.retail}
                    onChange={(e) => setFormData({ ...formData, retail: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">QIB (times)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.qib}
                    onChange={(e) => setFormData({ ...formData, qib: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">NII (times)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.nii}
                    onChange={(e) => setFormData({ ...formData, nii: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Total (auto-calculated)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.total}
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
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
                  {editingSub ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}