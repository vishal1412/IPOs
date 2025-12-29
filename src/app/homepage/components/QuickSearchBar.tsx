'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

interface IPOSuggestion {
  id: string;
  companyName: string;
  status: string;
}

interface QuickSearchBarProps {
  suggestions: IPOSuggestion[];
}

const QuickSearchBar = ({ suggestions }: QuickSearchBarProps) => {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<IPOSuggestion[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = suggestions.filter((ipo) =>
        ipo.companyName.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setFilteredSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery, suggestions]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/ipo-listings-dashboard?search=${encodeURIComponent(searchQuery)}`);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (companyName: string) => {
    setSearchQuery(companyName);
    setShowSuggestions(false);
    router.push(`/ipo-detail-pages?company=${encodeURIComponent(companyName)}`);
  };

  if (!isHydrated) {
    return (
      <div className="max-w-3xl mx-auto px-4">
        <div className="relative">
          <div className="flex items-center bg-white rounded-lg shadow-premium p-4">
            <Icon name="MagnifyingGlassIcon" size={24} className="text-text-secondary" />
            <input
              type="text"
              placeholder="Search IPOs by company name..."
              className="flex-1 ml-3 text-base outline-none text-text-primary"
              disabled
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4">
      <form onSubmit={handleSearch} className="relative">
        <div className="flex items-center bg-white rounded-lg shadow-premium p-4 hover:shadow-premium-hover transition-shadow duration-300">
          <Icon name="MagnifyingGlassIcon" size={24} className="text-text-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search IPOs by company name..."
            className="flex-1 ml-3 text-base outline-none text-text-primary"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setShowSuggestions(false);
              }}
              className="p-1 hover:bg-surface rounded-full transition-colors duration-300"
            >
              <Icon name="XMarkIcon" size={20} className="text-text-secondary" />
            </button>
          )}
        </div>

        {showSuggestions && filteredSuggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-premium max-h-80 overflow-y-auto z-10">
            {filteredSuggestions.map((suggestion) => (
              <button
                key={suggestion.id}
                type="button"
                onClick={() => handleSuggestionClick(suggestion.companyName)}
                className="w-full px-4 py-3 text-left hover:bg-surface transition-colors duration-300 flex items-center justify-between border-b border-border last:border-b-0"
              >
                <div className="flex items-center space-x-3">
                  <Icon name="BuildingOfficeIcon" size={20} className="text-text-secondary" />
                  <span className="text-sm font-medium text-text-primary">{suggestion.companyName}</span>
                </div>
                <span
                  className={`text-xs font-mono px-2 py-1 rounded ${
                    suggestion.status === 'Open' ?'bg-success/10 text-success'
                      : suggestion.status === 'Upcoming' ?'bg-warning/10 text-warning' :'bg-muted text-muted-foreground'
                  }`}
                >
                  {suggestion.status}
                </span>
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};

export default QuickSearchBar;