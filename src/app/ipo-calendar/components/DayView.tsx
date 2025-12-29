'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface IPOEvent {
  id: string;
  companyName: string;
  status: string;
  segment: string;
  eventType: 'opening' | 'closing' | 'allotment' | 'listing';
  date: string;
  priceRange: string;
  lotSize: number;
  subscriptionStatus?: string;
}

interface DayViewProps {
  currentDate: Date;
  events: IPOEvent[];
}

const DayView = ({ currentDate, events }: DayViewProps) => {
  const getEventsForDate = () => {
    const dateStr = currentDate.toISOString().split('T')[0];
    return events.filter(event => event.date === dateStr);
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      upcoming: 'bg-trust-builder',
      open: 'bg-success',
      closed: 'bg-warning',
      allotment: 'bg-advisory-orange',
      listed: 'bg-primary',
    };
    return colors[status] || 'bg-muted';
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; label: string }> = {
      upcoming: { bg: 'bg-trust-builder/10', text: 'text-trust-builder', label: 'Upcoming' },
      open: { bg: 'bg-success/10', text: 'text-success', label: 'Open Now' },
      closed: { bg: 'bg-warning/10', text: 'text-warning', label: 'Closed' },
      allotment: { bg: 'bg-advisory-orange/10', text: 'text-advisory-orange', label: 'Allotment' },
      listed: { bg: 'bg-primary/10', text: 'text-primary', label: 'Listed' },
    };
    return badges[status] || { bg: 'bg-muted', text: 'text-text-secondary', label: 'Unknown' };
  };

  const getEventIcon = (eventType: string) => {
    const icons: Record<string, any> = {
      opening: 'PlayIcon',
      closing: 'StopIcon',
      allotment: 'CheckCircleIcon',
      listing: 'ChartBarIcon',
    };
    return icons[eventType] || 'CalendarIcon';
  };

  const dayEvents = getEventsForDate();

  return (
    <div className="bg-card rounded-lg shadow-minimal overflow-hidden">
      <div className="bg-surface border-b border-border p-4 lg:p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-heading font-bold text-text-primary">
              {currentDate.toLocaleDateString('en-IN', { 
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </h3>
            <p className="text-sm font-mono text-text-intelligent mt-1">
              {dayEvents.length} {dayEvents.length === 1 ? 'event' : 'events'} scheduled
            </p>
          </div>
          <div className="flex items-center gap-2 bg-success/10 px-3 py-2 rounded-md">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-data"></div>
            <span className="text-xs font-mono text-success font-medium">Live Updates</span>
          </div>
        </div>
      </div>

      <div className="p-4 lg:p-6">
        {dayEvents.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="CalendarIcon" size={48} className="text-muted mx-auto mb-4" />
            <p className="text-lg font-heading font-medium text-text-secondary mb-2">
              No IPO Events Today
            </p>
            <p className="text-sm font-mono text-text-intelligent">
              Check other dates for upcoming IPO activities
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {dayEvents.map((event) => {
              const statusBadge = getStatusBadge(event.status);
              return (
                <Link
                  key={event.id}
                  href="/ipo-detail-pages"
                  className="block group"
                >
                  <div className="bg-surface rounded-lg p-4 lg:p-6 hover:shadow-premium transition-all duration-300 border border-border hover:border-primary">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-3 mb-3">
                          <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${getStatusColor(event.status)}`}></div>
                          <div className="flex-1">
                            <h4 className="text-lg font-heading font-bold text-text-primary group-hover:text-primary transition-colors duration-300 mb-1">
                              {event.companyName}
                            </h4>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`px-2 py-1 rounded text-xs font-mono font-medium ${statusBadge.bg} ${statusBadge.text}`}>
                                {statusBadge.label}
                              </span>
                              <span className="px-2 py-1 bg-muted rounded text-xs font-mono text-text-secondary">
                                {event.segment}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 mb-4">
                          <Icon
                            name={getEventIcon(event.eventType)}
                            size={20}
                            className="text-primary flex-shrink-0"
                          />
                          <span className="text-sm font-heading font-semibold text-text-primary capitalize">
                            {event.eventType} Event
                          </span>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs font-mono text-text-secondary mb-1">Price Range</p>
                            <p className="text-sm font-mono font-semibold text-text-primary">
                              {event.priceRange}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-mono text-text-secondary mb-1">Lot Size</p>
                            <p className="text-sm font-mono font-semibold text-text-primary">
                              {event.lotSize} shares
                            </p>
                          </div>
                          {event.subscriptionStatus && (
                            <div className="col-span-2">
                              <p className="text-xs font-mono text-text-secondary mb-1">Subscription Status</p>
                              <p className="text-sm font-mono font-semibold text-success">
                                {event.subscriptionStatus}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex lg:flex-col gap-2">
                        <button className="flex-1 lg:flex-none px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-heading font-semibold hover:bg-primary/90 transition-all duration-300 shadow-minimal">
                          View Details
                        </button>
                        <button className="flex-1 lg:flex-none px-4 py-2 bg-surface text-text-secondary rounded-md text-sm font-heading font-medium hover:bg-muted transition-all duration-300">
                          Set Reminder
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default DayView;