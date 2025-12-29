'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface QuickLink {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
}

interface QuickAccessLinksProps {
  links: QuickLink[];
}

const QuickAccessLinks: React.FC<QuickAccessLinksProps> = ({ links }) => {
  return (
    <div className="bg-card rounded-lg shadow-minimal border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name="LinkIcon" size={20} className="text-secondary" />
        </div>
        <div>
          <h3 className="text-lg font-heading font-bold text-text-primary">
            Quick Access Links
          </h3>
          <p className="text-sm text-text-secondary">
            Direct links to registrar portals
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 bg-surface hover:bg-muted rounded-lg border border-border hover:border-primary transition-all duration-300 group"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon name={link.icon as any} size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-heading font-semibold text-text-primary mb-1 group-hover:text-primary transition-colors duration-300">
                    {link.title}
                  </h4>
                  <p className="text-xs text-text-secondary">
                    {link.description}
                  </p>
                </div>
              </div>
              <Icon
                name="ArrowTopRightOnSquareIcon"
                size={16}
                className="text-text-secondary group-hover:text-primary transition-colors duration-300 flex-shrink-0 ml-2"
              />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default QuickAccessLinks;