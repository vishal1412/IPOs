import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

const ServicesSection = () => {
  const services: Service[] = [
    {
      icon: 'DocumentTextIcon',
      title: 'IPO Documentation & Compliance',
      description: 'Comprehensive documentation support ensuring full regulatory compliance',
      features: [
        'DRHP & RHP preparation',
        'Due diligence coordination',
        'SEBI filing management',
        'Legal documentation support'
      ]
    },
    {
      icon: 'CurrencyRupeeIcon',
      title: 'Valuation & Pricing Strategy',
      description: 'Expert valuation analysis to optimize your IPO pricing and market positioning',
      features: [
        'Company valuation analysis',
        'Price band determination',
        'Peer comparison studies',
        'Market timing advisory'
      ]
    },
    {
      icon: 'UserGroupIcon',
      title: 'Investor Relations & Roadshows',
      description: 'Strategic investor engagement to maximize subscription and market interest',
      features: [
        'Investor presentation design',
        'Roadshow coordination',
        'Analyst briefings',
        'Media relations management'
      ]
    },
    {
      icon: 'ChartBarIcon',
      title: 'Post-IPO Support',
      description: 'Continued guidance for successful public market operations',
      features: [
        'Listing day management',
        'Compliance monitoring',
        'Investor communication',
        'Performance tracking'
      ]
    },
    {
      icon: 'ShieldCheckIcon',
      title: 'Regulatory Advisory',
      description: 'Expert guidance on navigating complex regulatory requirements',
      features: [
        'SEBI compliance advisory',
        'Corporate governance setup',
        'Disclosure requirements',
        'Ongoing regulatory support'
      ]
    },
    {
      icon: 'BanknotesIcon',
      title: 'Financial Restructuring',
      description: 'Optimize your financial structure for successful public listing',
      features: [
        'Capital structure planning',
        'Debt optimization',
        'Working capital management',
        'Financial reporting systems'
      ]
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Icon name="SparklesIcon" size={20} className="text-primary" />
            <span className="text-sm font-mono text-primary font-medium">Comprehensive Services</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary mb-4">
            End-to-End IPO Advisory Services
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            From initial planning to post-listing support, we provide complete guidance throughout your IPO journey
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-minimal hover:shadow-premium transition-all duration-300 hover:-translate-y-1 border border-border"
            >
              <div className="flex items-center justify-center w-14 h-14 bg-primary/10 rounded-lg mb-4">
                <Icon name={service.icon as any} size={28} className="text-primary" />
              </div>
              
              <h3 className="text-xl font-heading font-bold text-text-primary mb-3">
                {service.title}
              </h3>
              
              <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <Icon name="CheckCircleIcon" size={18} className="text-success flex-shrink-0 mt-0.5" variant="solid" />
                    <span className="text-sm text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;