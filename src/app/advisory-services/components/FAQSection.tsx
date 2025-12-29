'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FAQ {
  question: string;
  answer: string;
}

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQ[] = [
    {
      question: 'What is the typical timeline for an IPO process?',
      answer: 'The complete IPO process typically takes 6-12 months from initial planning to listing. This includes preparation (2-3 months), documentation and filing (3-4 months), regulatory approval (2-3 months), and marketing/subscription (1-2 months). However, timelines can vary based on company readiness and market conditions.'
    },
    {
      question: 'What are the minimum requirements for a company to go public in India?',
      answer: 'Key requirements include: minimum post-issue paid-up capital of ₹10 crores, minimum net worth of ₹1 crore in 3 out of preceding 5 years, minimum average pre-tax operating profit of ₹15 crores in 3 out of preceding 5 years, and minimum market capitalization of ₹25 crores. Additional SEBI regulations apply based on company size and offering type.'
    },
    {
      question: 'How much does your IPO advisory service cost?',
      answer: 'Our fees vary based on the complexity and size of the offering. We offer three main packages: Startup IPO (starting from ₹15,00,000), Growth IPO (starting from ₹35,00,000), and Enterprise IPO (starting from ₹75,00,000). We also provide custom packages tailored to specific requirements. All fees are exclusive of GST and third-party costs.'
    },
    {
      question: 'What documents are required for the IPO process?',
      answer: 'Essential documents include: audited financial statements for the last 5 years, board resolutions, memorandum and articles of association, tax compliance certificates, due diligence reports, valuation reports, and various regulatory filings. Our team provides a comprehensive checklist and assists with all documentation requirements.'
    },
    {
      question: 'How do you determine the IPO price band?',
      answer: 'IPO pricing involves comprehensive analysis including: company valuation using DCF and comparable methods, peer comparison analysis, market conditions assessment, investor appetite evaluation, and regulatory guidelines. We work with merchant bankers and conduct extensive market research to arrive at an optimal price band that balances company interests with market acceptance.'
    },
    {
      question: 'What is your success rate with IPO listings?',
      answer: 'We maintain a 98.7% success rate with IPO listings. Out of 150+ companies we\'ve advised, 148 have successfully completed their IPO within the planned timeline. Our comprehensive approach, regulatory expertise, and strong market relationships contribute to this exceptional track record.'
    },
    {
      question: 'Do you provide post-IPO support?',
      answer: 'Yes, all our packages include post-IPO support ranging from 3 to 12 months depending on the package selected. This includes listing day management, compliance monitoring, investor relations support, quarterly reporting assistance, and ongoing regulatory advisory. We ensure a smooth transition to public company operations.'
    },
    {
      question: 'Can you help with international listings or dual listings?',
      answer: 'Yes, our Enterprise IPO package includes support for international roadshows and we have experience with dual listings. We work with international legal and financial advisors to navigate cross-border regulatory requirements and can coordinate listings on multiple exchanges including NSE, BSE, and select international markets.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Icon name="QuestionMarkCircleIcon" size={20} className="text-primary" />
            <span className="text-sm font-mono text-primary font-medium">FAQs</span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-text-secondary">
            Get answers to common questions about our IPO advisory services
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card rounded-xl border border-border shadow-minimal hover:shadow-premium transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <span className="text-base font-heading font-semibold text-text-primary pr-4">
                  {faq.question}
                </span>
                <Icon
                  name="ChevronDownIcon"
                  size={20}
                  className={`text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-4">
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center p-6 bg-surface rounded-xl border border-border">
          <h3 className="text-lg font-heading font-bold text-text-primary mb-2">
            Still have questions?
          </h3>
          <p className="text-sm text-text-secondary mb-4">
            Our team is here to help. Contact us for personalized assistance.
          </p>
          <a
            href="mailto:advisory@ipotrackerpo.com"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg text-sm font-heading font-semibold hover:bg-primary/90 transition-all duration-300"
          >
            <Icon name="EnvelopeIcon" size={18} />
            <span>advisory@ipotrackerpro.com</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;