import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatCard {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
  bgColor: string;
}

interface IPOStatsCardsProps {
  stats: StatCard[];
}

const IPOStatsCards = ({ stats }: IPOStatsCardsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-card rounded-lg shadow-minimal p-5 hover:shadow-premium transition-all duration-300 border border-border"
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`p-2.5 rounded-lg ${stat.bgColor}`}>
              <Icon name={stat.icon as any} size={20} className="text-white" />
            </div>
            <div
              className={`flex items-center space-x-1 text-xs font-medium ${
                stat.trend === 'up' ?'text-success'
                  : stat.trend === 'down' ?'text-error' :'text-text-secondary'
              }`}
            >
              {stat.trend === 'up' && <Icon name="ArrowTrendingUpIcon" size={14} />}
              {stat.trend === 'down' && <Icon name="ArrowTrendingDownIcon" size={14} />}
              <span>{stat.change}</span>
            </div>
          </div>
          <div>
            <p className="text-2xl font-heading font-bold text-text-primary mb-1">
              {stat.value}
            </p>
            <p className="text-sm text-text-secondary">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default IPOStatsCards;