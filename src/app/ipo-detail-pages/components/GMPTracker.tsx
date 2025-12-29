'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface GMPData {
  date: string;
  gmp: number;
  estimatedListing: number;
}

interface GMPTrackerProps {
  currentGMP: string;
  gmpPercentage: string;
  trend: 'up' | 'down';
  lastUpdated: string;
  historicalData: GMPData[];
}

const GMPTracker: React.FC<GMPTrackerProps> = ({
  currentGMP,
  gmpPercentage,
  trend,
  lastUpdated,
  historicalData,
}) => {
  const [timeframe, setTimeframe] = useState<'7d' | '15d' | '30d'>('7d');

  const getFilteredData = () => {
    const days = timeframe === '7d' ? 7 : timeframe === '15d' ? 15 : 30;
    return historicalData.slice(-days);
  };

  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-text-primary mb-1 flex items-center gap-2">
            <Icon name="ChartBarIcon" size={24} />
            Grey Market Premium (GMP)
          </h2>
          <p className="text-sm text-text-secondary">
            Last updated: {lastUpdated}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['7d', '15d', '30d'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`px-3 py-1.5 rounded-md text-sm font-heading font-medium transition-all duration-300 ${
                timeframe === period
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface text-text-secondary hover:bg-muted'
              }`}
            >
              {period.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg p-4 border border-primary/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-heading text-text-secondary">Current GMP</span>
            <Icon
              name={trend === 'up' ? 'ArrowTrendingUpIcon' : 'ArrowTrendingDownIcon'}
              size={20}
              className={trend === 'up' ? 'text-success' : 'text-error'}
            />
          </div>
          <div className="text-3xl font-heading font-bold text-primary mb-1">
            ₹{currentGMP}
          </div>
          <div className={`text-sm font-mono font-medium ${trend === 'up' ? 'text-success' : 'text-error'}`}>
            {gmpPercentage}% premium
          </div>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="text-sm font-heading text-text-secondary mb-2">Estimated Listing Price</div>
          <div className="text-2xl font-heading font-bold text-text-primary mb-1">
            ₹{historicalData[historicalData.length - 1]?.estimatedListing.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-text-secondary">Based on current GMP</div>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="text-sm font-heading text-text-secondary mb-2">GMP Trend</div>
          <div className="text-2xl font-heading font-bold text-text-primary mb-1">
            {trend === 'up' ? 'Bullish' : 'Bearish'}
          </div>
          <div className="text-xs text-text-secondary">Market sentiment indicator</div>
        </div>
      </div>

      <div className="w-full h-80 bg-surface rounded-lg p-4 border border-border" aria-label="GMP Historical Trend Chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={getFilteredData()}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              dataKey="date"
              stroke="#4A5568"
              style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }}
            />
            <YAxis
              stroke="#4A5568"
              style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="gmp"
              stroke="#1B365D"
              strokeWidth={2}
              name="GMP (₹)"
              dot={{ fill: '#1B365D', r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="estimatedListing"
              stroke="#00A86B"
              strokeWidth={2}
              name="Est. Listing (₹)"
              dot={{ fill: '#00A86B', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default GMPTracker;