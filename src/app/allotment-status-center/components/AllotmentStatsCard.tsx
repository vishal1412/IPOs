import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatItem {
  label: string;
  value: string;
  icon: string;
  trend?: string;
  trendDirection?: 'up' | 'down';
}

interface AllotmentStatsCardProps {
  stats: StatItem[];
}

const AllotmentStatsCard: React.FC<AllotmentStatsCardProps> = ({ stats }) => {
  return (
    <div className="bg-card rounded-lg shadow-minimal border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="ChartBarIcon" size={20} className="text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-heading font-bold text-text-primary">
            Allotment Statistics
          </h3>
          <p className="text-sm text-text-secondary">
            Real-time allotment data
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-surface rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name={stat.icon as any} size={16} className="text-primary" />
                <span className="text-xs text-text-secondary">{stat.label}</span>
              </div>
              {stat.trend && (
                <div className={`flex items-center space-x-1 ${
                  stat.trendDirection === 'up' ? 'text-success' : 'text-error'
                }`}>
                  <Icon
                    name={stat.trendDirection === 'up' ? 'ArrowTrendingUpIcon' : 'ArrowTrendingDownIcon'}
                    size={14}
                  />
                  <span className="text-xs font-mono font-medium">{stat.trend}</span>
                </div>
              )}
            </div>
            <div className="text-2xl font-heading font-bold text-text-primary">
              {stat.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllotmentStatsCard;