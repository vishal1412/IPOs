import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Metric {
  label: string;
  value: string;
  icon: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

interface KeyMetricsProps {
  metrics: Metric[];
}

const KeyMetrics: React.FC<KeyMetricsProps> = ({ metrics }) => {
  const getTrendColor = (trend?: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up':
        return 'text-success';
      case 'down':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <h2 className="text-xl font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
        <Icon name="ChartBarSquareIcon" size={24} />
        Key Metrics
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-surface rounded-lg p-4 border border-border hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon name={metric.icon as any} size={20} className="text-primary" />
              <span className="text-sm font-heading text-text-secondary">{metric.label}</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-heading font-bold text-text-primary">
                {metric.value}
              </span>
              {metric.trend && metric.trendValue && (
                <span className={`text-xs font-mono font-medium flex items-center gap-1 ${getTrendColor(metric.trend)}`}>
                  <Icon
                    name={metric.trend === 'up' ? 'ArrowTrendingUpIcon' : 'ArrowTrendingDownIcon'}
                    size={14}
                  />
                  {metric.trendValue}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyMetrics;