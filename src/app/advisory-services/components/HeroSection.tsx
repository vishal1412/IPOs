import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  onConsultationClick: () => void;
}

const HeroSection = ({ onConsultationClick }: HeroSectionProps) => {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/95 to-secondary overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Icon name="CheckBadgeIcon" size={20} className="text-success" variant="solid" />
              <span className="text-sm font-mono text-white font-medium">SEBI Registered Advisors</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-heading font-bold text-white leading-tight">
              Transform Your Company's Future with Expert IPO Advisory
            </h1>
            
            <p className="text-lg lg:text-xl text-white/90 leading-relaxed">
              Navigate the complexities of going public with confidence. Our experienced team has successfully guided 150+ companies through their IPO journey, raising over ₹25,000 crores in capital.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={onConsultationClick}
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-advisory-orange text-advisory-orange-foreground rounded-lg text-base font-heading font-semibold hover:bg-advisory-orange/90 transition-all duration-300 shadow-premium hover:shadow-xl hover:-translate-y-0.5"
              >
                <span>Schedule Free Consultation</span>
                <Icon name="ArrowRightIcon" size={20} />
              </button>
              
              <button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg text-base font-heading font-semibold hover:bg-white/20 transition-all duration-300 border border-white/30"
              >
                <span>Explore Services</span>
                <Icon name="ChevronDownIcon" size={20} />
              </button>
            </div>
            
            <div className="flex items-center space-x-8 pt-6">
              <div className="flex items-center space-x-2">
                <Icon name="ClockIcon" size={24} className="text-success" />
                <div>
                  <div className="text-2xl font-heading font-bold text-white">6-12</div>
                  <div className="text-sm text-white/80">Months Average</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Icon name="ChartBarIcon" size={24} className="text-success" />
                <div>
                  <div className="text-2xl font-heading font-bold text-white">98.7%</div>
                  <div className="text-sm text-white/80">Success Rate</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Icon name="UserGroupIcon" size={24} className="text-success" />
                <div>
                  <div className="text-2xl font-heading font-bold text-white">150+</div>
                  <div className="text-sm text-white/80">Companies Listed</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block relative">
            <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-premium">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
                    <Icon name="DocumentCheckIcon" size={24} className="text-success" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-white mb-1">End-to-End Support</h3>
                    <p className="text-sm text-white/80">From documentation to listing day management</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
                    <Icon name="ShieldCheckIcon" size={24} className="text-success" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-white mb-1">Regulatory Compliance</h3>
                    <p className="text-sm text-white/80">Expert guidance on SEBI regulations and requirements</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
                    <Icon name="CurrencyRupeeIcon" size={24} className="text-success" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-white mb-1">Valuation Optimization</h3>
                    <p className="text-sm text-white/80">Maximize your company's market valuation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;