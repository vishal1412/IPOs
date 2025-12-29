import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CTASectionProps {
  onConsultationClick: () => void;
}

const CTASection = ({ onConsultationClick }: CTASectionProps) => {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
          <Icon name="SparklesIcon" size={20} className="text-success" />
          <span className="text-sm font-mono text-white font-medium">Ready to Go Public?</span>
        </div>
        
        <h2 className="text-3xl lg:text-4xl xl:text-5xl font-heading font-bold text-white mb-6 leading-tight">
          Start Your IPO Journey with India's Most Trusted Advisory Team
        </h2>
        
        <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Join 150+ successful companies that have achieved their public listing goals with our expert guidance. Schedule your free consultation today.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onConsultationClick}
            className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-advisory-orange text-advisory-orange-foreground rounded-lg text-base font-heading font-semibold hover:bg-advisory-orange/90 transition-all duration-300 shadow-premium hover:shadow-xl hover:-translate-y-0.5"
          >
            <Icon name="CalendarIcon" size={20} />
            <span>Schedule Free Consultation</span>
          </button>
          
          <a
            href="tel:+919876543210"
            className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg text-base font-heading font-semibold hover:bg-white/20 transition-all duration-300 border border-white/30"
          >
            <Icon name="PhoneIcon" size={20} />
            <span>+91 98765 43210</span>
          </a>
        </div>
        
        <div className="mt-12 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="flex flex-col items-center space-y-2">
            <Icon name="ClockIcon" size={32} className="text-success" />
            <div className="text-sm text-white/80">Response within</div>
            <div className="text-xl font-heading font-bold text-white">24 Hours</div>
          </div>
          
          <div className="flex flex-col items-center space-y-2">
            <Icon name="ShieldCheckIcon" size={32} className="text-success" />
            <div className="text-sm text-white/80">Confidentiality</div>
            <div className="text-xl font-heading font-bold text-white">100% Assured</div>
          </div>
          
          <div className="flex flex-col items-center space-y-2">
            <Icon name="CheckBadgeIcon" size={32} className="text-success" />
            <div className="text-sm text-white/80">SEBI Registered</div>
            <div className="text-xl font-heading font-bold text-white">Advisors</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;