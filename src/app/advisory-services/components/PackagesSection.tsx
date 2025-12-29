import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Package {
  name: string;
  description: string;
  price: string;
  priceNote: string;
  features: string[];
  highlighted: boolean;
  icon: string;
}

interface PackagesSectionProps {
  onConsultationClick: () => void;
}

const PackagesSection = ({ onConsultationClick }: PackagesSectionProps) => {
  const packages: Package[] = [
    {
      name: 'Startup IPO',
      description: 'For emerging companies planning their first public offering',
      price: '₹15,00,000',
      priceNote: 'Starting from',
      icon: 'RocketLaunchIcon',
      highlighted: false,
      features: [
        'IPO readiness assessment',
        'Basic documentation support',
        'SEBI filing assistance',
        'Valuation guidance',
        'Listing day support',
        '3 months post-IPO support'
      ]
    },
    {
      name: 'Growth IPO',
      description: 'Comprehensive support for established companies',
      price: '₹35,00,000',
      priceNote: 'Starting from',
      icon: 'ChartBarIcon',
      highlighted: true,
      features: [
        'Complete IPO documentation',
        'Regulatory compliance management',
        'Strategic valuation advisory',
        'Investor roadshow coordination',
        'Media relations support',
        'Book building assistance',
        'Listing day management',
        '6 months post-IPO support',
        'Dedicated relationship manager'
      ]
    },
    {
      name: 'Enterprise IPO',
      description: 'Premium service for large-scale public offerings',
      price: '₹75,00,000',
      priceNote: 'Starting from',
      icon: 'BuildingOfficeIcon',
      highlighted: false,
      features: [
        'All Growth IPO features',
        'International roadshow support',
        'Institutional investor relations',
        'Advanced financial restructuring',
        'Corporate governance setup',
        'Anchor investor coordination',
        'Post-listing compliance',
        '12 months premium support',
        'Executive advisory team',
        'Priority response guarantee'
      ]
    }
  ];

  return (
    <section className="py-16 lg:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Icon name="CurrencyRupeeIcon" size={20} className="text-primary" />
            <span className="text-sm font-mono text-primary font-medium">Service Packages</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary mb-4">
            Choose Your IPO Advisory Package
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Flexible packages designed to meet your company's specific needs and budget
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-xl p-6 shadow-minimal hover:shadow-premium transition-all duration-300 border-2 ${
                pkg.highlighted
                  ? 'border-primary lg:-mt-4 lg:mb-4' :'border-border hover:border-primary/30'
              }`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="px-4 py-1.5 bg-primary text-primary-foreground rounded-full text-xs font-heading font-semibold shadow-minimal">
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="flex items-center justify-center w-14 h-14 bg-primary/10 rounded-lg mb-4">
                <Icon name={pkg.icon as any} size={28} className="text-primary" />
              </div>
              
              <h3 className="text-2xl font-heading font-bold text-text-primary mb-2">
                {pkg.name}
              </h3>
              
              <p className="text-sm text-text-secondary mb-4">
                {pkg.description}
              </p>
              
              <div className="mb-6">
                <div className="text-xs text-text-secondary mb-1">{pkg.priceNote}</div>
                <div className="text-3xl font-heading font-bold text-primary">
                  {pkg.price}
                </div>
                <div className="text-xs text-text-secondary mt-1">+ GST as applicable</div>
              </div>
              
              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <Icon name="CheckCircleIcon" size={18} className="text-success flex-shrink-0 mt-0.5" variant="solid" />
                    <span className="text-sm text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button
                onClick={onConsultationClick}
                className={`w-full py-3 rounded-lg text-sm font-heading font-semibold transition-all duration-300 ${
                  pkg.highlighted
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-minimal'
                    : 'bg-surface text-text-primary hover:bg-primary hover:text-primary-foreground border border-border'
                }`}
              >
                Schedule Consultation
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-sm text-text-secondary mb-4">
            Need a custom package? We can tailor our services to your specific requirements.
          </p>
          <button
            onClick={onConsultationClick}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg text-sm font-heading font-semibold hover:bg-secondary/90 transition-all duration-300"
          >
            <Icon name="ChatBubbleLeftRightIcon" size={20} />
            <span>Discuss Custom Package</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;