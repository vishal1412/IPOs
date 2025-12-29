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

interface MonthViewProps {
  currentDate: Date;
  events: IPOEvent[];
}

const MonthView = ({ currentDate, events }: MonthViewProps) => {
  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];
    
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const getEventsForDate = (date: Date | null) => {
    if (!date) return [];
    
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

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const days = getDaysInMonth();
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-card rounded-lg shadow-minimal overflow-hidden">
      <div className="grid grid-cols-7 bg-surface border-b border-border">
        {weekDays.map((day) => (
          <div
            key={day}
            className="p-3 text-center text-sm font-heading font-semibold text-text-secondary"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 divide-x divide-y divide-border">
        {days.map((date, index) => {
          const dayEvents = getEventsForDate(date);
          const today = isToday(date);

          return (
            <div
              key={index}
              className={`min-h-[120px] lg:min-h-[140px] p-2 ${
                !date ? 'bg-muted/30' : 'bg-card hover:bg-surface transition-colors duration-300'
              }`}
            >
              {date && (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-sm font-heading font-medium ${
                        today
                          ? 'bg-primary text-primary-foreground w-7 h-7 rounded-full flex items-center justify-center'
                          : 'text-text-primary'
                      }`}
                    >
                      {date.getDate()}
                    </span>
                    {dayEvents.length > 0 && (
                      <span className="text-xs font-mono text-text-intelligent bg-muted px-1.5 py-0.5 rounded">
                        {dayEvents.length}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    {dayEvents.slice(0, 2).map((event) => (
                      <Link
                        key={event.id}
                        href="/ipo-detail-pages"
                        className="block group"
                      >
                        <div className="bg-surface rounded p-1.5 hover:shadow-minimal transition-all duration-300">
                          <div className="flex items-start gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${getStatusColor(event.status)}`}></div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-heading font-medium text-text-primary truncate group-hover:text-primary transition-colors duration-300">
                                {event.companyName}
                              </p>
                              <div className="flex items-center gap-1 mt-0.5">
                                <Icon
                                  name={getEventIcon(event.eventType)}
                                  size={10}
                                  className="text-text-intelligent flex-shrink-0"
                                />
                                <span className="text-[10px] font-mono text-text-intelligent capitalize">
                                  {event.eventType}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                    {dayEvents.length > 2 && (
                      <button className="w-full text-[10px] font-mono text-primary hover:underline text-left pl-1.5">
                        +{dayEvents.length - 2} more
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MonthView;