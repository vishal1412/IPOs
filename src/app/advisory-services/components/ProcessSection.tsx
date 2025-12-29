import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration: string;
  icon: string;
}

const ProcessSection = () => {
  const steps: ProcessStep[] = [
    {
      number: '01',
      title: 'Initial Consultation & Assessment',
      description: 'Comprehensive evaluation of your company\'s IPO readiness, financial health, and market positioning',
      duration: '2-4 weeks',
      icon: 'ClipboardDocumentCheckIcon'
    },
    {
      number: '02',
      title: 'Strategic Planning & Documentation',
      description: 'Develop IPO strategy, prepare documentation, and coordinate with merchant bankers and legal advisors',
      duration: '8-12 weeks',
      icon: 'DocumentTextIcon'
    },
    {
      number: '03',
      title: 'Regulatory Filing & Approval',
      description: 'DRHP preparation, SEBI filing, and managing the regulatory approval process',
      duration: '12-16 weeks',
      icon: 'ShieldCheckIcon'
    },
    {
      number: '04',
      title: 'Marketing & Roadshows',
      description: 'Investor presentations, roadshow coordination, and building market interest',
      duration: '3-4 weeks',
      icon: 'PresentationChartLineIcon'
    },
    {
      number: '05',
      title: 'Pricing & Subscription',
      description: 'Price band finalization, book building process, and subscription monitoring',
      duration: '1-2 weeks',
      icon: 'CurrencyRupeeIcon'
    },
    {
      number: '06',
      title: 'Listing & Post-IPO Support',
      description: 'Listing day management, compliance setup, and ongoing investor relations support',
      duration: 'Ongoing',
      icon: 'RocketLaunchIcon'
    }
  ];

  return (
    <section className="py-16 lg:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Icon name="MapIcon" size={20} className="text-primary" />
            <span className="text-sm font-mono text-primary font-medium">Our Process</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary mb-4">
            Your IPO Journey, Step by Step
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            A structured, proven approach that takes you from IPO planning to successful public listing
          </p>
        </div>
        
        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border transform -translate-x-1/2"></div>
          
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div className="bg-card rounded-xl p-6 shadow-minimal hover:shadow-premium transition-all duration-300 border border-border">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-2">
                          <Icon name={step.icon as any} size={24} className="text-primary" />
                        </div>
                        <div className="text-4xl font-heading font-bold text-primary/20">
                          {step.number}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm text-text-secondary mb-3 leading-relaxed">
                          {step.description}
                        </p>
                        <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-primary/10 rounded-md">
                          <Icon name="ClockIcon" size={16} className="text-primary" />
                          <span className="text-xs font-mono text-primary font-medium">
                            {step.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-primary rounded-full border-4 border-surface items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                
                <div className="hidden lg:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;