'use client';

import React, { useState, useEffect } from 'react';
import RegistrarCard from './RegistrarCard';
import IPOStatusCard from './IPOStatusCard';
import StatusCheckForm from './StatusCheckForm';
import QuickAccessLinks from './QuickAccessLinks';
import AllotmentStatsCard from './AllotmentStatsCard';
import Icon from '@/components/ui/AppIcon';

interface Registrar {
  id: string;
  name: string;
  logo: string;
  logoAlt: string;
  website: string;
  activeIPOs: number;
  totalIPOs: number;
  avgProcessingTime: string;
  lastUpdated: string;
}

interface IPOStatus {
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
}

interface QuickLink {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
}

interface StatItem {
  label: string;
  value: string;
  icon: string;
  trend?: string;
  trendDirection?: 'up' | 'down';
}

const AllotmentCenterInteractive: React.FC = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<'check' | 'status' | 'registrars'>('check');
  const [selectedRegistrar, setSelectedRegistrar] = useState<string>('');
  const [mockRegistrars, setMockRegistrars] = useState<Registrar[]>([]);
  const [mockIPOStatuses, setMockIPOStatuses] = useState<IPOStatus[]>([]);
  const [mockQuickLinks, setMockQuickLinks] = useState<QuickLink[]>([]);
  const [mockStats, setMockStats] = useState<StatItem[]>([]);

  useEffect(() => {
    setIsHydrated(true);
    
    // Fetch data from JSON files
    Promise.all([
      fetch('/data/allotment-registrars.json').then(res => res.json()),
      fetch('/data/allotment-ipo-statuses.json').then(res => res.json()),
      fetch('/data/allotment-quick-links.json').then(res => res.json()),
      fetch('/data/allotment-stats.json').then(res => res.json())
    ]).then(([registrars, statuses, links, stats]) => {
      setMockRegistrars(registrars);
      setMockIPOStatuses(statuses);
      setMockQuickLinks(links);
      setMockStats(stats);
    }).catch(error => {
      console.error('Error loading data:', error);
    });
  }, []);

  const handleCheckStatus = (registrarId: string) => {
    setSelectedRegistrar(registrarId);
    setActiveTab('check');
    if (isHydrated) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStatusSubmit = (data: {registrar: string;pan: string;applicationNumber: string;}) => {
    console.log('Status check submitted:', data);
    setActiveTab('status');
  };

  const handleViewDetails = (ipoId: string) => {
    console.log('View details for IPO:', ipoId);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="w-full pt-24 pb-16 px-4 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="animate-pulse space-y-8">
              <div className="h-32 bg-surface rounded-lg"></div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="h-96 bg-surface rounded-lg"></div>
                </div>
                <div className="space-y-6">
                  <div className="h-64 bg-surface rounded-lg"></div>
                  <div className="h-64 bg-surface rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full pt-24 pb-16 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="CheckCircleIcon" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-heading font-bold text-text-primary">
                  Allotment Status Center
                </h1>
                <p className="text-text-secondary mt-1">
                  Check your IPO allotment status across all major registrars
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 px-4 py-2 bg-success/10 rounded-lg border border-success/20 inline-flex">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse-data"></div>
              <span className="text-sm font-mono text-success font-medium">
                Live Data • Updated 27/12/2025 09:56
              </span>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex items-center space-x-2 border-b border-border">
              <button
                onClick={() => setActiveTab('check')}
                className={`px-6 py-3 text-sm font-heading font-semibold transition-all duration-300 border-b-2 ${
                activeTab === 'check' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-primary'}`
                }>

                Check Status
              </button>
              <button
                onClick={() => setActiveTab('status')}
                className={`px-6 py-3 text-sm font-heading font-semibold transition-all duration-300 border-b-2 ${
                activeTab === 'status' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-primary'}`
                }>

                My Applications
              </button>
              <button
                onClick={() => setActiveTab('registrars')}
                className={`px-6 py-3 text-sm font-heading font-semibold transition-all duration-300 border-b-2 ${
                activeTab === 'registrars' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-primary'}`
                }>

                Registrars
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {activeTab === 'check' &&
              <StatusCheckForm
                onSubmit={handleStatusSubmit}
                registrars={mockRegistrars.map((r) => ({ id: r.id, name: r.name }))} />

              }

              {activeTab === 'status' &&
              <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-heading font-bold text-text-primary">
                      Your Applications
                    </h2>
                    <span className="text-sm text-text-secondary">
                      {mockIPOStatuses.length} applications found
                    </span>
                  </div>
                  {mockIPOStatuses.map((ipo) =>
                <IPOStatusCard
                  key={ipo.id}
                  ipo={ipo}
                  onViewDetails={handleViewDetails} />

                )}
                </div>
              }

              {activeTab === 'registrars' &&
              <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-heading font-bold text-text-primary">
                      All Registrars
                    </h2>
                    <span className="text-sm text-text-secondary">
                      {mockRegistrars.length} registrars available
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {mockRegistrars.map((registrar) =>
                  <RegistrarCard
                    key={registrar.id}
                    registrar={registrar}
                    onCheckStatus={handleCheckStatus} />

                  )}
                  </div>
                </div>
              }
            </div>

            <div className="space-y-6">
              <AllotmentStatsCard stats={mockStats} />
              <QuickAccessLinks links={mockQuickLinks} />

              <div className="bg-card rounded-lg shadow-minimal border border-border p-6">
                <div className="flex items-start space-x-3 mb-4">
                  <Icon name="InformationCircleIcon" size={20} className="text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-heading font-semibold text-text-primary mb-2">
                      Important Information
                    </h3>
                    <ul className="space-y-2 text-xs text-text-secondary">
                      <li className="flex items-start space-x-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>Allotment status is updated within 2-4 days after IPO closure</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>Keep your PAN and application number ready for status check</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>Refund amounts are credited within 7 working days</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>Contact your registrar directly for any discrepancies</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

};

export default AllotmentCenterInteractive;