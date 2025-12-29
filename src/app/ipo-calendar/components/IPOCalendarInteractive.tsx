'use client';

import React, { useState, useEffect } from 'react';
import CalendarHeader from './CalendarHeader';
import CalendarFilters from './CalendarFilters';
import MonthView from './MonthView';
import WeekView from './WeekView';
import DayView from './DayView';
import TimelineView from './TimelineView';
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

const IPOCalendarInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentView, setCurrentView] = useState<'month' | 'week' | 'day'>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showFilters, setShowFilters] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [showTimeline, setShowTimeline] = useState(false);
  const [mockEvents, setMockEvents] = useState<IPOEvent[]>([]);
  const [mockTimelines, setMockTimelines] = useState<IPOTimeline[]>([]);

  useEffect(() => {
    setIsHydrated(true);
    
    // Fetch data from JSON files
    Promise.all([
      fetch('/data/calendar-events.json').then(res => res.json()),
      fetch('/data/calendar-timelines.json').then(res => res.json())
    ]).then(([events, timelines]) => {
      setMockEvents(events);
      setMockTimelines(timelines);
    }).catch(error => {
      console.error('Error loading calendar data:', error);
    });
  }, []);

  const filterEvents = (events: IPOEvent[]) => {
    return events.filter(event => {
      const statusMatch = selectedStatus === 'all' || event.status === selectedStatus;
      const segmentMatch = selectedSegment === 'all' || event.segment === selectedSegment;
      return statusMatch && segmentMatch;
    });
  };

  const filterTimelines = (timelines: IPOTimeline[]) => {
    return timelines.filter(timeline => {
      const statusMatch = selectedStatus === 'all' || timeline.status === selectedStatus;
      const segmentMatch = selectedSegment === 'all' || timeline.segment === selectedSegment;
      return statusMatch && segmentMatch;
    });
  };

  const handleTodayClick = () => {
    setCurrentDate(new Date());
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-20 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-32 bg-surface rounded-lg"></div>
            <div className="h-96 bg-surface rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  const filteredEvents = filterEvents(mockEvents);
  const filteredTimelines = filterTimelines(mockTimelines);

  return (
    <div className="space-y-6">
      <CalendarHeader
        currentView={currentView}
        onViewChange={setCurrentView}
        currentDate={currentDate}
        onDateChange={setCurrentDate}
        onTodayClick={handleTodayClick}
      />

      <CalendarFilters
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedSegment={selectedSegment}
        onSegmentChange={setSelectedSegment}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
      />

      <div className="flex items-center justify-between bg-card rounded-lg shadow-minimal p-4">
        <div className="flex items-center gap-2">
          <Icon name="ViewColumnsIcon" size={20} className="text-primary" />
          <span className="text-sm font-heading font-medium text-text-primary">
            View Mode
          </span>
        </div>
        <button
          onClick={() => setShowTimeline(!showTimeline)}
          className={`px-4 py-2 rounded-md text-sm font-heading font-medium transition-all duration-300 ${
            showTimeline
              ? 'bg-primary text-primary-foreground shadow-minimal'
              : 'bg-surface text-text-secondary hover:bg-muted'
          }`}
        >
          {showTimeline ? 'Calendar View' : 'Timeline View'}
        </button>
      </div>

      {showTimeline ? (
        <TimelineView timelines={filteredTimelines} />
      ) : (
        <>
          {currentView === 'month' && (
            <MonthView currentDate={currentDate} events={filteredEvents} />
          )}
          {currentView === 'week' && (
            <WeekView currentDate={currentDate} events={filteredEvents} />
          )}
          {currentView === 'day' && (
            <DayView currentDate={currentDate} events={filteredEvents} />
          )}
        </>
      )}

      <div className="bg-card rounded-lg shadow-minimal p-4 lg:p-6">
        <div className="flex items-start gap-3">
          <Icon name="InformationCircleIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-heading font-semibold text-text-primary mb-2">
              Calendar Legend
            </h4>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-trust-builder"></div>
                <span className="text-xs font-mono text-text-secondary">Upcoming</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success"></div>
                <span className="text-xs font-mono text-text-secondary">Open</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-warning"></div>
                <span className="text-xs font-mono text-text-secondary">Closed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-advisory-orange"></div>
                <span className="text-xs font-mono text-text-secondary">Allotment</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="text-xs font-mono text-text-secondary">Listed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPOCalendarInteractive;