import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatItem {
  icon: string;
  value: string;
  label: string;
  description: string;
}

const StatsSection = () => {
  const stats: StatItem[] = [
    {
      icon: 'BuildingOfficeIcon',
      value: '150+',
      label: 'Successful IPOs',
      description: 'Companies successfully listed across NSE and BSE'
    },
    {
      icon: 'CurrencyRupeeIcon',
      value: '₹25,000 Cr+',
      label: 'Capital Raised',
      description: 'Total funds mobilized for our clients'
    },
    {
      icon: 'ChartBarIcon',
      value: '98.7%',
      label: 'Success Rate',
      description: 'IPOs completed within planned timeline'
    },
    {
      icon: 'UserGroupIcon',
      value: '50+',
      label: 'Expert Team',
      description: 'Seasoned professionals with 15+ years experience'
    }
  ];

  return (
    <section className="py-16 lg:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary mb-4">
            Proven Track Record of Excellence
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our numbers speak for themselves. We've helped companies across diverse sectors achieve their public listing goals with exceptional results.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-minimal hover:shadow-premium transition-all duration-300 hover:-translate-y-1 border border-border"
            >
              <div className="flex items-center justify-center w-14 h-14 bg-primary/10 rounded-lg mb-4">
                <Icon name={stat.icon as any} size={28} className="text-primary" />
              </div>
              
              <div className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-2">
                {stat.value}
              </div>
              
              <div className="text-base font-heading font-semibold text-text-primary mb-2">
                {stat.label}
              </div>
              
              <p className="text-sm text-text-secondary leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;