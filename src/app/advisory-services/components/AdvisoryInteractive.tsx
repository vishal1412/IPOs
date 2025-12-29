'use client';

import React, { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import StatsSection from './StatsSection';
import ServicesSection from './ServicesSection';
import ProcessSection from './ProcessSection';
import TestimonialsSection from './TestimonialsSection';
import PackagesSection from './PackagesSection';
import ConsultationModal from './ConsultationModal';
import FAQSection from './FAQSection';
import CTASection from './CTASection';

const AdvisoryInteractive = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse">
          <div className="h-96 bg-surface"></div>
          <div className="max-w-7xl mx-auto px-4 py-16 space-y-8">
            <div className="h-64 bg-surface rounded-xl"></div>
            <div className="h-64 bg-surface rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  const handleConsultationClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <HeroSection onConsultationClick={handleConsultationClick} />
      <StatsSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <PackagesSection onConsultationClick={handleConsultationClick} />
      <FAQSection />
      <CTASection onConsultationClick={handleConsultationClick} />
      <ConsultationModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
};

export default AdvisoryInteractive;