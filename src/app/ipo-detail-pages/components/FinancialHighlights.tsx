import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface FinancialData {
  year: string;
  revenue: number;
  profit: number;
  ebitda: number;
}

interface FinancialHighlightsProps {
  financialData: FinancialData[];
  peRatio: string;
  roe: string;
  debtToEquity: string;
  currentRatio: string;
}

const FinancialHighlights: React.FC<FinancialHighlightsProps> = ({
  financialData,
  peRatio,
  roe,
  debtToEquity,
  currentRatio,
}) => {
  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <h2 className="text-xl font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
        <Icon name="CurrencyRupeeIcon" size={24} />
        Financial Highlights
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="text-sm font-heading text-text-secondary mb-1">P/E Ratio</div>
          <div className="text-2xl font-heading font-bold text-text-primary">{peRatio}</div>
        </div>
        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="text-sm font-heading text-text-secondary mb-1">ROE</div>
          <div className="text-2xl font-heading font-bold text-text-primary">{roe}%</div>
        </div>
        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="text-sm font-heading text-text-secondary mb-1">Debt/Equity</div>
          <div className="text-2xl font-heading font-bold text-text-primary">{debtToEquity}</div>
        </div>
        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="text-sm font-heading text-text-secondary mb-1">Current Ratio</div>
          <div className="text-2xl font-heading font-bold text-text-primary">{currentRatio}</div>
        </div>
      </div>

      <div className="w-full h-80 bg-surface rounded-lg p-4 border border-border" aria-label="Financial Performance Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={financialData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              dataKey="year"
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
            <Bar dataKey="revenue" fill="#1B365D" name="Revenue (₹ Cr)" />
            <Bar dataKey="profit" fill="#00A86B" name="Profit (₹ Cr)" />
            <Bar dataKey="ebitda" fill="#2E5984" name="EBITDA (₹ Cr)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FinancialHighlights;