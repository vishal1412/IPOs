import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface MarketStat {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
}

interface MarketInsightsProps {
  stats: MarketStat[];
}

const MarketInsights = ({ stats }: MarketInsightsProps) => {
  return (
    <section className="py-12 lg:py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-heading font-bold text-text-primary mb-3">Market Insights</h2>
          <p className="text-base text-text-secondary max-w-2xl mx-auto">
            Real-time market statistics and performance indicators for informed decision making
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-card rounded-lg shadow-minimal p-6 hover:shadow-premium transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg ${
                  stat.trend === 'up' ? 'bg-success/10' : stat.trend === 'down' ? 'bg-error/10' : 'bg-muted'
                } flex items-center justify-center`}>
                  <Icon
                    name={stat.icon as any}
                    size={20}
                    className={stat.trend === 'up' ? 'text-success' : stat.trend === 'down' ? 'text-error' : 'text-text-secondary'}
                  />
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded text-xs font-mono ${
                  stat.trend === 'up' ?'bg-success/10 text-success'
                    : stat.trend === 'down' ?'bg-error/10 text-error' :'bg-muted text-muted-foreground'
                }`}>
                  {stat.trend === 'up' && <Icon name="ArrowUpIcon" size={12} />}
                  {stat.trend === 'down' && <Icon name="ArrowDownIcon" size={12} />}
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className="text-3xl font-heading font-bold text-text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketInsights;