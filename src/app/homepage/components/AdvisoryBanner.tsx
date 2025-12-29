import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const AdvisoryBanner = () => {
  return (
    <section className="py-12 lg:py-16 bg-gradient-to-r from-advisory-orange to-advisory-orange/90">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
          <div className="text-center lg:text-left space-y-3">
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <Icon name="SparklesIcon" size={24} className="text-advisory-orange-foreground" />
              <span className="text-sm font-mono text-advisory-orange-foreground/90 font-medium">Expert Advisory Services</span>
            </div>
            <h2 className="text-2xl lg:text-3xl font-heading font-bold text-advisory-orange-foreground">
              Planning Your Company's IPO Journey?
            </h2>
            <p className="text-base text-advisory-orange-foreground/90 max-w-2xl">
              Get professional guidance from our experienced team. We provide end-to-end IPO listing services with proven track record.
            </p>
          </div>
          <Link
            href="/advisory-services"
            className="flex-shrink-0 px-8 py-4 bg-white text-advisory-orange rounded-lg text-base font-heading font-semibold hover:bg-white/90 transition-all duration-300 shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 flex items-center space-x-2"
          >
            <Icon name="UserGroupIcon" size={20} />
            <span>Schedule Consultation</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AdvisoryBanner;