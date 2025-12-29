import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CategorySubscription {
  category: string;
  times: string;
  applications: string;
  percentage: number;
}

interface SubscriptionStatusProps {
  overallSubscription: string;
  categories: CategorySubscription[];
  lastUpdated: string;
}

const SubscriptionStatus: React.FC<SubscriptionStatusProps> = ({
  overallSubscription,
  categories,
  lastUpdated,
}) => {
  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-text-primary mb-1 flex items-center gap-2">
            <Icon name="ChartPieIcon" size={24} />
            Subscription Status
          </h2>
          <p className="text-sm text-text-secondary">Last updated: {lastUpdated}</p>
        </div>
        <div className="bg-gradient-to-br from-success/10 to-success/20 rounded-lg px-6 py-3 border border-success/30">
          <div className="text-sm font-heading text-text-secondary mb-1">Overall Subscription</div>
          <div className="text-3xl font-heading font-bold text-success">{overallSubscription}x</div>
        </div>
      </div>

      <div className="space-y-4">
        {categories.map((category, index) => (
          <div key={index} className="bg-surface rounded-lg p-4 border border-border">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-base font-heading font-semibold text-text-primary mb-1">
                  {category.category}
                </div>
                <div className="text-sm text-text-secondary">
                  {category.applications} applications
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-heading font-bold text-primary">{category.times}x</div>
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(category.percentage, 100)}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubscriptionStatus;