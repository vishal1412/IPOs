'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CalendarHeaderProps {
  currentView: 'month' | 'week' | 'day';
  onViewChange: (view: 'month' | 'week' | 'day') => void;
  currentDate: Date;
  onDateChange: (date: Date) => void;
  onTodayClick: () => void;
}

const CalendarHeader = ({
  currentView,
  onViewChange,
  currentDate,
  onDateChange,
  onTodayClick,
}: CalendarHeaderProps) => {
  const formatDisplayDate = () => {
    const options: Intl.DateTimeFormatOptions = 
      currentView === 'month' 
        ? { month: 'long', year: 'numeric' }
        : currentView === 'week'
        ? { day: 'numeric', month: 'short', year: 'numeric' }
        : { day: 'numeric', month: 'long', year: 'numeric' };
    
    return currentDate.toLocaleDateString('en-IN', options);
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    
    if (currentView === 'month') {
      newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
    } else if (currentView === 'week') {
      newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    } else {
      newDate.setDate(newDate.getDate() + (direction === 'next' ? 1 : -1));
    }
    
    onDateChange(newDate);
  };

  return (
    <div className="bg-card rounded-lg shadow-minimal p-4 lg:p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigateDate('prev')}
            className="p-2 rounded-md hover:bg-surface transition-colors duration-300"
            aria-label="Previous period"
          >
            <Icon name="ChevronLeftIcon" size={20} className="text-text-secondary" />
          </button>
          
          <h2 className="text-xl lg:text-2xl font-heading font-bold text-text-primary min-w-[200px] text-center">
            {formatDisplayDate()}
          </h2>
          
          <button
            onClick={() => navigateDate('next')}
            className="p-2 rounded-md hover:bg-surface transition-colors duration-300"
            aria-label="Next period"
          >
            <Icon name="ChevronRightIcon" size={20} className="text-text-secondary" />
          </button>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={onTodayClick}
            className="px-4 py-2 bg-surface text-text-secondary rounded-md text-sm font-heading font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Today
          </button>

          <div className="flex items-center bg-surface rounded-md p-1">
            <button
              onClick={() => onViewChange('month')}
              className={`px-3 py-1.5 rounded text-sm font-heading font-medium transition-all duration-300 ${
                currentView === 'month' ?'bg-primary text-primary-foreground shadow-minimal' :'text-text-secondary hover:text-primary'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => onViewChange('week')}
              className={`px-3 py-1.5 rounded text-sm font-heading font-medium transition-all duration-300 ${
                currentView === 'week' ?'bg-primary text-primary-foreground shadow-minimal' :'text-text-secondary hover:text-primary'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => onViewChange('day')}
              className={`px-3 py-1.5 rounded text-sm font-heading font-medium transition-all duration-300 ${
                currentView === 'day' ?'bg-primary text-primary-foreground shadow-minimal' :'text-text-secondary hover:text-primary'
              }`}
            >
              Day
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarHeader;