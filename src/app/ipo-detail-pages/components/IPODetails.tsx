import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface IPODetailsProps {
  issueSize: string;
  priceRange: string;
  lotSize: string;
  openDate: string;
  closeDate: string;
  listingDate: string;
  issueType: string;
  faceValue: string;
  leadManagers: string[];
  registrar: string;
}

const IPODetails: React.FC<IPODetailsProps> = ({
  issueSize,
  priceRange,
  lotSize,
  openDate,
  closeDate,
  listingDate,
  issueType,
  faceValue,
  leadManagers,
  registrar,
}) => {
  return (
    <div className="bg-card rounded-lg shadow-minimal p-6 mb-6">
      <h2 className="text-xl font-heading font-bold text-text-primary mb-4 flex items-center gap-2">
        <Icon name="DocumentTextIcon" size={24} />
        IPO Details
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between py-3 border-b border-border">
            <span className="text-sm font-heading text-text-secondary">Issue Size</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {issueSize}
            </span>
          </div>
          <div className="flex items-start justify-between py-3 border-b border-border">
            <span className="text-sm font-heading text-text-secondary">Price Range</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {priceRange}
            </span>
          </div>
          <div className="flex items-start justify-between py-3 border-b border-border">
            <span className="text-sm font-heading text-text-secondary">Lot Size</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {lotSize}
            </span>
          </div>
          <div className="flex items-start justify-between py-3 border-b border-border">
            <span className="text-sm font-heading text-text-secondary">Issue Type</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {issueType}
            </span>
          </div>
          <div className="flex items-start justify-between py-3">
            <span className="text-sm font-heading text-text-secondary">Face Value</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {faceValue}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start justify-between py-3 border-b border-border">
            <span className="text-sm font-heading text-text-secondary">Open Date</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {openDate}
            </span>
          </div>
          <div className="flex items-start justify-between py-3 border-b border-border">
            <span className="text-sm font-heading text-text-secondary">Close Date</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {closeDate}
            </span>
          </div>
          <div className="flex items-start justify-between py-3 border-b border-border">
            <span className="text-sm font-heading text-text-secondary">Listing Date</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {listingDate}
            </span>
          </div>
          <div className="flex items-start justify-between py-3 border-b border-border">
            <span className="text-sm font-heading text-text-secondary">Lead Managers</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {leadManagers.join(', ')}
            </span>
          </div>
          <div className="flex items-start justify-between py-3">
            <span className="text-sm font-heading text-text-secondary">Registrar</span>
            <span className="text-base font-heading font-semibold text-text-primary text-right">
              {registrar}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPODetails;