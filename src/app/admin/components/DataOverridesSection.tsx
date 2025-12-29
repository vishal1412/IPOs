'use client';

import React, { useState, useEffect } from 'react';

interface AdminOverride {
  id: string;
  symbol: string;
  field: string;
  originalValue: any;
  overrideValue: any;
  reason: string;
  updatedBy: string;
  updatedAt: string;
}

interface DataOverridesSectionProps {
  onUpdate: () => void;
}

export default function DataOverridesSection({ onUpdate }: DataOverridesSectionProps) {
  const [overrides, setOverrides] = useState<AdminOverride[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newOverride, setNewOverride] = useState({
    symbol: '',
    field: '',
    originalValue: '',
    overrideValue: '',
    reason: '',
    updatedBy: 'Admin',
  });

  useEffect(() => {
    fetchOverrides();
  }, []);

  const fetchOverrides = async () => {
    try {
      const response = await fetch('/api/admin/overrides');
      const data = await response.json();
      setOverrides(data || []);
    } catch (error) {
      console.error('Error fetching overrides:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/admin/overrides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOverride),
      });

      if (response.ok) {
        setShowModal(false);
        setNewOverride({
          symbol: '',
          field: '',
          originalValue: '',
          overrideValue: '',
          reason: '',
          updatedBy: 'Admin',
        });
        await fetchOverrides();
        onUpdate();
      }
    } catch (error) {
      console.error('Error creating override:', error);
    }
  };

  const handleDeleteOverride = async (id: string) => {
    if (!confirm('Are you sure you want to delete this override?')) return;

    try {
      const response = await fetch(`/api/admin/overrides/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchOverrides();
        onUpdate();
      }
    } catch (error) {
      console.error('Error deleting override:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading overrides...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Data Overrides</h2>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
        >
          Add Override
        </button>
      </div>

      {overrides.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No overrides configured. Click "Add Override" to create one.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Symbol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Field</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Original</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Override</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Updated</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {overrides.map((override) => (
                <tr key={override.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {override.symbol}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{override.field}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {String(override.originalValue)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                    {String(override.overrideValue)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{override.reason}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(override.updatedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={() => handleDeleteOverride(override.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Override Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Add Data Override</h3>
            <form onSubmit={handleCreateOverride}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Symbol</label>
                  <input
                    type="text"
                    required
                    value={newOverride.symbol}
                    onChange={(e) => setNewOverride({ ...newOverride, symbol: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Field</label>
                  <input
                    type="text"
                    required
                    value={newOverride.field}
                    onChange={(e) => setNewOverride({ ...newOverride, field: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Original Value</label>
                  <input
                    type="text"
                    required
                    value={newOverride.originalValue}
                    onChange={(e) => setNewOverride({ ...newOverride, originalValue: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Override Value</label>
                  <input
                    type="text"
                    required
                    value={newOverride.overrideValue}
                    onChange={(e) => setNewOverride({ ...newOverride, overrideValue: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
                  <textarea
                    required
                    value={newOverride.reason}
                    onChange={(e) => setNewOverride({ ...newOverride, reason: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    rows={3}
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
                  Create Override
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}