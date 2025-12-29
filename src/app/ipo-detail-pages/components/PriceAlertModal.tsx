'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface PriceAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  companyName: string;
}

const PriceAlertModal: React.FC<PriceAlertModalProps> = ({
  isOpen,
  onClose,
  companyName,
}) => {
  const [email, setEmail] = useState('');
  const [alertType, setAlertType] = useState<'gmp' | 'subscription' | 'listing'>('gmp');
  const [threshold, setThreshold] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Price alert set successfully for ${companyName}!\nEmail: ${email}\nAlert Type: ${alertType}\nThreshold: ${threshold}`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-premium w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-xl font-heading font-bold text-text-primary">Set Price Alert</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-text-secondary hover:bg-surface transition-colors duration-300"
            aria-label="Close modal"
          >
            <Icon name="XMarkIcon" size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-heading font-medium text-text-primary mb-2">
              Company
            </label>
            <input
              type="text"
              value={companyName}
              disabled
              className="w-full px-4 py-2.5 rounded-md border border-border bg-muted text-text-secondary"
            />
          </div>

          <div>
            <label className="block text-sm font-heading font-medium text-text-primary mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
              className="w-full px-4 py-2.5 rounded-md border border-input bg-card text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="block text-sm font-heading font-medium text-text-primary mb-2">
              Alert Type
            </label>
            <select
              value={alertType}
              onChange={(e) => setAlertType(e.target.value as any)}
              className="w-full px-4 py-2.5 rounded-md border border-input bg-card text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="gmp">GMP Change</option>
              <option value="subscription">Subscription Status</option>
              <option value="listing">Listing Date</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-heading font-medium text-text-primary mb-2">
              Threshold Value
            </label>
            <input
              type="text"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
              placeholder="e.g., ₹50 or 5x"
              required
              className="w-full px-4 py-2.5 rounded-md border border-input bg-card text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-md border border-border bg-card text-text-secondary hover:bg-surface transition-all duration-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-heading font-semibold"
            >
              Set Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PriceAlertModal;