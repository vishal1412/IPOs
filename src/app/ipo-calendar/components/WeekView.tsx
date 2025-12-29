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

interface WeekViewProps {
  currentDate: Date;
  events: IPOEvent[];
}

const WeekView = ({ currentDate, events }: WeekViewProps) => {
  const getWeekDays = () => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day;
    startOfWeek.setDate(diff);

    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      days.push(date);
    }

    return days;
  };

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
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

  const getEventIcon = (eventType: string) => {
    const icons: Record<string, any> = {
      opening: 'PlayIcon',
      closing: 'StopIcon',
      allotment: 'CheckCircleIcon',
      listing: 'ChartBarIcon',
    };
    return icons[eventType] || 'CalendarIcon';
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const weekDays = getWeekDays();

  return (
    <div className="bg-card rounded-lg shadow-minimal overflow-hidden">
      <div className="grid grid-cols-7 divide-x divide-border bg-surface">
        {weekDays.map((date) => {
          const today = isToday(date);
          return (
            <div
              key={date.toISOString()}
              className={`p-3 text-center ${today ? 'bg-primary/10' : ''}`}
            >
              <div className="text-xs font-heading font-medium text-text-secondary mb-1">
                {date.toLocaleDateString('en-IN', { weekday: 'short' })}
              </div>
              <div
                className={`text-lg font-heading font-bold ${
                  today
                    ? 'bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center mx-auto'
                    : 'text-text-primary'
                }`}
              >
                {date.getDate()}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-7 divide-x divide-border min-h-[400px]">
        {weekDays.map((date) => {
          const dayEvents = getEventsForDate(date);
          return (
            <div
              key={date.toISOString()}
              className="p-3 bg-card hover:bg-surface transition-colors duration-300"
            >
              <div className="space-y-2">
                {dayEvents.map((event) => (
                  <Link
                    key={event.id}
                    href="/ipo-detail-pages"
                    className="block group"
                  >
                    <div className="bg-surface rounded-lg p-3 hover:shadow-minimal transition-all duration-300 border border-border">
                      <div className="flex items-start gap-2 mb-2">
                        <div className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ${getStatusColor(event.status)}`}></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-heading font-semibold text-text-primary group-hover:text-primary transition-colors duration-300 line-clamp-2">
                            {event.companyName}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-2">
                        <Icon
                          name={getEventIcon(event.eventType)}
                          size={14}
                          className="text-text-intelligent flex-shrink-0"
                        />
                        <span className="text-xs font-mono text-text-intelligent capitalize">
                          {event.eventType}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-text-secondary">Price:</span>
                          <span className="text-xs font-mono font-medium text-text-primary">
                            {event.priceRange}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-text-secondary">Lot:</span>
                          <span className="text-xs font-mono font-medium text-text-primary">
                            {event.lotSize}
                          </span>
                        </div>
                        {event.subscriptionStatus && (
                          <div className="pt-1 border-t border-border">
                            <span className="text-xs font-mono text-success font-medium">
                              {event.subscriptionStatus}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeekView;