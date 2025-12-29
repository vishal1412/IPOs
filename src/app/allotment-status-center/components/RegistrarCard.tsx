'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface RegistrarCardProps {
  registrar: {
    id: string;
    name: string;
    logo: string;
    logoAlt: string;
    website: string;
    activeIPOs: number;
    totalIPOs: number;
    avgProcessingTime: string;
    lastUpdated: string;
  };
  onCheckStatus: (registrarId: string) => void;
}

const RegistrarCard: React.FC<RegistrarCardProps> = ({ registrar, onCheckStatus }) => {
  return (
    <div className="bg-card rounded-lg shadow-minimal hover:shadow-premium transition-all duration-300 border border-border overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-surface rounded-lg flex items-center justify-center overflow-hidden">
              <AppImage
                src={registrar.logo}
                alt={registrar.logoAlt}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-lg font-heading font-bold text-text-primary mb-1">
                {registrar.name}
              </h3>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse-data"></div>
                  <span className="text-xs font-mono text-success font-medium">Live</span>
                </div>
                <span className="text-xs text-text-secondary">
                  Updated: {registrar.lastUpdated}
                </span>
              </div>
            </div>
          </div>
          <a
            href={registrar.website}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-md text-text-secondary hover:bg-surface hover:text-primary transition-colors duration-300"
            aria-label={`Visit ${registrar.name} website`}
          >
            <Icon name="ArrowTopRightOnSquareIcon" size={20} />
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-surface rounded-lg p-3">
            <div className="text-xs text-text-secondary mb-1">Active IPOs</div>
            <div className="text-xl font-heading font-bold text-primary">
              {registrar.activeIPOs}
            </div>
          </div>
          <div className="bg-surface rounded-lg p-3">
            <div className="text-xs text-text-secondary mb-1">Total IPOs</div>
            <div className="text-xl font-heading font-bold text-text-primary">
              {registrar.totalIPOs}
            </div>
          </div>
          <div className="bg-surface rounded-lg p-3">
            <div className="text-xs text-text-secondary mb-1">Avg. Time</div>
            <div className="text-sm font-heading font-bold text-text-primary">
              {registrar.avgProcessingTime}
            </div>
          </div>
        </div>

        <button
          onClick={() => onCheckStatus(registrar.id)}
          className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-md text-sm font-heading font-semibold hover:bg-primary/90 transition-all duration-300 shadow-minimal hover:shadow-premium hover:-translate-y-0.5 flex items-center justify-center space-x-2"
        >
          <Icon name="MagnifyingGlassIcon" size={18} />
          <span>Check Allotment Status</span>
        </button>
      </div>
    </div>
  );
};

export default RegistrarCard;