'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  liveIpoCount: number;
  marketStatus: 'open' | 'closed';
}

const HeroSection = ({ liveIpoCount, marketStatus }: HeroSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <section className="relative bg-gradient-to-br from-primary via-primary/95 to-secondary py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm font-mono text-white font-medium">Loading...</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-white leading-tight">
              Your Gateway to IPO Intelligence
            </h1>
            <p className="text-lg lg:text-xl text-white/90 max-w-3xl mx-auto">
              Real-time tracking, comprehensive analysis, and expert insights for informed IPO investment decisions
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/95 to-secondary py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center space-y-6 lg:space-y-8">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
            <div className={`w-2 h-2 rounded-full ${marketStatus === 'open' ? 'bg-success animate-pulse-data' : 'bg-warning'}`}></div>
            <span className="text-sm font-mono text-white font-medium">
              {marketStatus === 'open' ? 'Market Open' : 'Market Closed'} • {liveIpoCount} Active IPOs
            </span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-heading font-bold text-white leading-tight">
            Your Gateway to <span className="text-accent">IPO Intelligence</span>
          </h1>

          <p className="text-lg lg:text-xl text-white/90 max-w-3xl mx-auto">
            Real-time tracking, comprehensive analysis, and expert insights for informed IPO investment decisions
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/ipo-listings-dashboard"
              className="w-full sm:w-auto px-8 py-4 bg-white text-primary rounded-lg text-base font-heading font-semibold hover:bg-white/90 transition-all duration-300 shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            >
              <Icon name="ChartBarIcon" size={20} />
              <span>Explore IPO Dashboard</span>
            </Link>
            <Link
              href="/advisory-services"
              className="w-full sm:w-auto px-8 py-4 bg-advisory-orange text-advisory-orange-foreground rounded-lg text-base font-heading font-semibold hover:bg-advisory-orange/90 transition-all duration-300 shadow-minimal hover:shadow-premium hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            >
              <Icon name="UserGroupIcon" size={20} />
              <span>Get Expert Advisory</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 pt-8 max-w-4xl mx-auto">
            {[
              { label: 'Active IPOs', value: liveIpoCount.toString(), icon: 'ChartBarIcon' },
              { label: 'Data Accuracy', value: '99.7%', icon: 'CheckCircleIcon' },
              { label: 'Real-Time Updates', value: '24/7', icon: 'ClockIcon' },
              { label: 'Expert Analysis', value: 'Daily', icon: 'DocumentTextIcon' },
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 lg:p-6 text-center">
                <div className="flex justify-center mb-2">
                  <Icon name={stat.icon as any} size={24} className="text-accent" />
                </div>
                <div className="text-2xl lg:text-3xl font-heading font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/80 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;