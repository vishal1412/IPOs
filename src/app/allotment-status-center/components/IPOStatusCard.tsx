'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface IPOStatusCardProps {
  ipo: {
    id: string;
    companyName: string;
    registrar: string;
    allotmentDate: string;
    status: 'Pending' | 'Allotted' | 'Not Allotted' | 'Processing';
    applicationNumber: string;
    panNumber: string;
    sharesApplied: number;
    sharesAllotted: number;
    refundAmount: string;
  };
  onViewDetails: (ipoId: string) => void;
}

const IPOStatusCard: React.FC<IPOStatusCardProps> = ({ ipo, onViewDetails }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Allotted':
        return 'bg-success/10 text-success border-success/20';
      case 'Not Allotted':
        return 'bg-error/10 text-error border-error/20';
      case 'Processing':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted text-text-secondary border-border';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Allotted':
        return 'CheckCircleIcon';
      case 'Not Allotted':
        return 'XCircleIcon';
      case 'Processing':
        return 'ClockIcon';
      default:
        return 'QuestionMarkCircleIcon';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-minimal hover:shadow-premium transition-all duration-300 border border-border overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-heading font-bold text-text-primary mb-2">
              {ipo.companyName}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Icon name="BuildingOfficeIcon" size={16} />
              <span>{ipo.registrar}</span>
            </div>
          </div>
          <div className={`px-3 py-1.5 rounded-md border flex items-center space-x-2 ${getStatusColor(ipo.status)}`}>
            <Icon name={getStatusIcon(ipo.status) as any} size={16} />
            <span className="text-xs font-heading font-semibold">{ipo.status}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <div className="text-xs text-text-secondary mb-1">Application No.</div>
            <div className="text-sm font-mono font-medium text-text-primary">
              {ipo.applicationNumber}
            </div>
          </div>
          <div>
            <div className="text-xs text-text-secondary mb-1">PAN Number</div>
            <div className="text-sm font-mono font-medium text-text-primary">
              {ipo.panNumber}
            </div>
          </div>
          <div>
            <div className="text-xs text-text-secondary mb-1">Shares Applied</div>
            <div className="text-sm font-heading font-bold text-text-primary">
              {ipo.sharesApplied.toLocaleString('en-IN')}
            </div>
          </div>
          <div>
            <div className="text-xs text-text-secondary mb-1">Shares Allotted</div>
            <div className="text-sm font-heading font-bold text-primary">
              {ipo.sharesAllotted.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {ipo.refundAmount && (
          <div className="bg-surface rounded-lg p-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Refund Amount</span>
              <span className="text-lg font-heading font-bold text-success">
                ₹{ipo.refundAmount}
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="CalendarIcon" size={16} />
            <span>Allotment: {ipo.allotmentDate}</span>
          </div>
          <button
            onClick={() => onViewDetails(ipo.id)}
            className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-heading font-semibold hover:bg-secondary/90 transition-all duration-300 flex items-center space-x-2"
          >
            <span>View Details</span>
            <Icon name="ArrowRightIcon" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default IPOStatusCard;