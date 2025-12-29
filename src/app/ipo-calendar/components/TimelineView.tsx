'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface IPOTimeline {
  id: string;
  companyName: string;
  status: string;
  segment: string;
  openDate: string;
  closeDate: string;
  allotmentDate: string;
  listingDate: string;
  priceRange: string;
  subscriptionStatus?: string;
}

interface TimelineViewProps {
  timelines: IPOTimeline[];
}

const TimelineView = ({ timelines }: TimelineViewProps) => {
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      upcoming: 'border-trust-builder bg-trust-builder/10',
      open: 'border-success bg-success/10',
      closed: 'border-warning bg-warning/10',
      allotment: 'border-advisory-orange bg-advisory-orange/10',
      listed: 'border-primary bg-primary/10',
    };
    return colors[status] || 'border-muted bg-muted/10';
  };

  const getStatusDot = (status: string) => {
    const colors: Record<string, string> = {
      upcoming: 'bg-trust-builder',
      open: 'bg-success',
      closed: 'bg-warning',
      allotment: 'bg-advisory-orange',
      listed: 'bg-primary',
    };
    return colors[status] || 'bg-muted';
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getPhaseStatus = (currentStatus: string, phase: string) => {
    const statusOrder = ['upcoming', 'open', 'closed', 'allotment', 'listed'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const phaseIndex = statusOrder.indexOf(phase);
    
    if (phaseIndex < currentIndex) return 'completed';
    if (phaseIndex === currentIndex) return 'active';
    return 'pending';
  };

  return (
    <div className="space-y-6">
      {timelines.map((timeline) => (
        <div
          key={timeline.id}
          className={`bg-card rounded-lg shadow-minimal border-l-4 ${getStatusColor(timeline.status)} overflow-hidden`}
        >
          <div className="p-4 lg:p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
              <div className="flex-1">
                <Link href="/ipo-detail-pages" className="group">
                  <h3 className="text-xl font-heading font-bold text-text-primary group-hover:text-primary transition-colors duration-300 mb-2">
                    {timeline.companyName}
                  </h3>
                </Link>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getStatusDot(timeline.status)}`}></div>
                    <span className="text-sm font-mono text-text-secondary capitalize">
                      {timeline.status}
                    </span>
                  </div>
                  <span className="px-2 py-1 bg-muted rounded text-xs font-mono text-text-secondary">
                    {timeline.segment}
                  </span>
                  <span className="text-sm font-mono text-text-primary font-medium">
                    {timeline.priceRange}
                  </span>
                </div>
                {timeline.subscriptionStatus && (
                  <div className="mt-2">
                    <span className="text-sm font-mono text-success font-semibold">
                      {timeline.subscriptionStatus}
                    </span>
                  </div>
                )}
              </div>

              <Link
                href="/ipo-detail-pages"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-heading font-semibold hover:bg-primary/90 transition-all duration-300 shadow-minimal text-center"
              >
                View Full Details
              </Link>
            </div>

            <div className="relative">
              <div className="absolute top-0 left-4 lg:left-0 bottom-0 w-0.5 bg-border"></div>

              <div className="space-y-6 lg:space-y-8">
                <div className="relative pl-12 lg:pl-0 lg:grid lg:grid-cols-4 lg:gap-4">
                  <div className="lg:col-span-1 mb-2 lg:mb-0">
                    <div className="flex items-center gap-3">
                      <div className={`absolute left-0 lg:relative w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                        getPhaseStatus(timeline.status, 'open') === 'completed'
                          ? 'border-success bg-success' : getPhaseStatus(timeline.status,'open') === 'active'
                          ? 'border-success bg-card' :'border-border bg-card'
                      }`}>
                        {getPhaseStatus(timeline.status, 'open') === 'completed' ? (
                          <Icon name="CheckIcon" size={16} className="text-white" />
                        ) : (
                          <Icon name="PlayIcon" size={16} className={
                            getPhaseStatus(timeline.status, 'open') === 'active'
                              ? 'text-success' :'text-text-secondary'
                          } />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-heading font-semibold text-text-primary">Opening</p>
                        <p className="text-xs font-mono text-text-intelligent">{formatDate(timeline.openDate)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-1 mb-2 lg:mb-0">
                    <div className="flex items-center gap-3">
                      <div className={`absolute left-0 lg:relative w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                        getPhaseStatus(timeline.status, 'closed') === 'completed'
                          ? 'border-warning bg-warning' : getPhaseStatus(timeline.status,'closed') === 'active'
                          ? 'border-warning bg-card' :'border-border bg-card'
                      }`}>
                        {getPhaseStatus(timeline.status, 'closed') === 'completed' ? (
                          <Icon name="CheckIcon" size={16} className="text-white" />
                        ) : (
                          <Icon name="StopIcon" size={16} className={
                            getPhaseStatus(timeline.status, 'closed') === 'active'
                              ? 'text-warning' :'text-text-secondary'
                          } />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-heading font-semibold text-text-primary">Closing</p>
                        <p className="text-xs font-mono text-text-intelligent">{formatDate(timeline.closeDate)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-1 mb-2 lg:mb-0">
                    <div className="flex items-center gap-3">
                      <div className={`absolute left-0 lg:relative w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                        getPhaseStatus(timeline.status, 'allotment') === 'completed'
                          ? 'border-advisory-orange bg-advisory-orange' : getPhaseStatus(timeline.status,'allotment') === 'active'
                          ? 'border-advisory-orange bg-card' :'border-border bg-card'
                      }`}>
                        {getPhaseStatus(timeline.status, 'allotment') === 'completed' ? (
                          <Icon name="CheckIcon" size={16} className="text-white" />
                        ) : (
                          <Icon name="CheckCircleIcon" size={16} className={
                            getPhaseStatus(timeline.status, 'allotment') === 'active'
                              ? 'text-advisory-orange' :'text-text-secondary'
                          } />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-heading font-semibold text-text-primary">Allotment</p>
                        <p className="text-xs font-mono text-text-intelligent">{formatDate(timeline.allotmentDate)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-1">
                    <div className="flex items-center gap-3">
                      <div className={`absolute left-0 lg:relative w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                        getPhaseStatus(timeline.status, 'listed') === 'completed'
                          ? 'border-primary bg-primary' : getPhaseStatus(timeline.status,'listed') === 'active'
                          ? 'border-primary bg-card' :'border-border bg-card'
                      }`}>
                        {getPhaseStatus(timeline.status, 'listed') === 'completed' ? (
                          <Icon name="CheckIcon" size={16} className="text-white" />
                        ) : (
                          <Icon name="ChartBarIcon" size={16} className={
                            getPhaseStatus(timeline.status, 'listed') === 'active'
                              ? 'text-primary' :'text-text-secondary'
                          } />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-heading font-semibold text-text-primary">Listing</p>
                        <p className="text-xs font-mono text-text-intelligent">{formatDate(timeline.listingDate)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TimelineView;