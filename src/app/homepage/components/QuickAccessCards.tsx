import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface QuickAccessCard {
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
}

interface QuickAccessCardsProps {
  cards: QuickAccessCard[];
}

const QuickAccessCards = ({ cards }: QuickAccessCardsProps) => {
  return (
    <section className="py-12 lg:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-heading font-bold text-text-primary mb-3">Quick Access</h2>
          <p className="text-base text-text-secondary max-w-2xl mx-auto">
            Navigate to key features and tools for comprehensive IPO tracking and analysis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <Link
              key={index}
              href={card.href}
              className="bg-card rounded-lg shadow-minimal hover:shadow-premium transition-all duration-300 hover:-translate-y-1 p-6 group"
            >
              <div className={`w-12 h-12 rounded-lg ${card.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={card.icon as any} size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                {card.title}
              </h3>
              <p className="text-sm text-text-secondary mb-4">{card.description}</p>
              <div className="flex items-center space-x-2 text-primary">
                <span className="text-sm font-heading font-semibold">Access Now</span>
                <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAccessCards;