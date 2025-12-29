'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface TrendingIPO {
  id: string;
  companyName: string;
  logo: string;
  logoAlt: string;
  sector: string;
  priceRange: string;
  gmp: string;
  gmpPercentage: number;
  subscriptionStatus: string;
  status: 'Open' | 'Upcoming' | 'Closed';
}

interface TrendingIPOsCarouselProps {
  trendingIPOs: TrendingIPO[];
}

const TrendingIPOsCarousel = ({ trendingIPOs }: TrendingIPOsCarouselProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trendingIPOs.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isHydrated, trendingIPOs.length]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + trendingIPOs.length) % trendingIPOs.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % trendingIPOs.length);
  };

  if (!isHydrated) {
    return (
      <section className="py-12 lg:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl lg:text-3xl font-heading font-bold text-text-primary">Trending IPOs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-lg shadow-minimal p-6 animate-pulse">
                <div className="h-16 bg-muted rounded mb-4"></div>
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl lg:text-3xl font-heading font-bold text-text-primary">Trending IPOs</h2>
            <p className="text-sm text-text-secondary mt-1">Most watched IPOs in the market</p>
          </div>
          <Link
            href="/ipo-listings-dashboard"
            className="hidden lg:flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-300"
          >
            <span className="text-sm font-heading font-semibold">View All</span>
            <Icon name="ArrowRightIcon" size={16} />
          </Link>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingIPOs.slice(currentIndex, currentIndex + 3).map((ipo, index) => (
              <Link
                key={ipo.id}
                href={`/ipo-detail-pages?company=${encodeURIComponent(ipo.companyName)}`}
                className="bg-card rounded-lg shadow-minimal hover:shadow-premium transition-all duration-300 hover:-translate-y-1 p-6 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface flex items-center justify-center">
                      <AppImage src={ipo.logo} alt={ipo.logoAlt} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-base font-heading font-semibold text-text-primary group-hover:text-primary transition-colors duration-300">
                        {ipo.companyName}
                      </h3>
                      <p className="text-xs text-text-secondary">{ipo.sector}</p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      ipo.status === 'Open' ?'bg-success/10 text-success'
                        : ipo.status === 'Upcoming' ?'bg-warning/10 text-warning' :'bg-muted text-muted-foreground'
                    }`}
                  >
                    {ipo.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-secondary">Price Range</span>
                    <span className="text-sm font-heading font-semibold text-text-primary">{ipo.priceRange}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-secondary">GMP</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-heading font-semibold text-success">{ipo.gmp}</span>
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded ${
                          ipo.gmpPercentage > 0 ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
                        }`}
                      >
                        {ipo.gmpPercentage > 0 ? '+' : ''}
                        {ipo.gmpPercentage}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-secondary">Subscription</span>
                    <span className="text-sm font-heading font-semibold text-text-primary">{ipo.subscriptionStatus}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs text-text-secondary">View Details</span>
                  <Icon name="ArrowRightIcon" size={16} className="text-primary group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={handlePrevious}
              className="w-10 h-10 rounded-full bg-card shadow-minimal hover:shadow-premium transition-all duration-300 flex items-center justify-center hover:bg-primary hover:text-primary-foreground"
              aria-label="Previous IPOs"
            >
              <Icon name="ChevronLeftIcon" size={20} />
            </button>
            <div className="flex items-center space-x-2">
              {trendingIPOs.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-primary w-8' : 'bg-border hover:bg-primary/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-card shadow-minimal hover:shadow-premium transition-all duration-300 flex items-center justify-center hover:bg-primary hover:text-primary-foreground"
              aria-label="Next IPOs"
            >
              <Icon name="ChevronRightIcon" size={20} />
            </button>
          </div>
        </div>

        <Link
          href="/ipo-listings-dashboard"
          className="lg:hidden flex items-center justify-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-300 mt-6"
        >
          <span className="text-sm font-heading font-semibold">View All IPOs</span>
          <Icon name="ArrowRightIcon" size={16} />
        </Link>
      </div>
    </section>
  );
};

export default TrendingIPOsCarousel;