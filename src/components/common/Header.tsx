'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
}

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems: NavigationItem[] = [
    { label: 'Home', href: '/homepage', icon: 'HomeIcon' },
    { label: 'IPO Dashboard', href: '/ipo-listings-dashboard', icon: 'ChartBarIcon' },
    { label: 'IPO Calendar', href: '/ipo-calendar', icon: 'CalendarIcon' },
    { label: 'Allotment Status', href: '/allotment-status-center', icon: 'CheckCircleIcon' },
    { label: 'Advisory', href: '/advisory-services', icon: 'UserGroupIcon' },
  ];

  const isActive = (href: string) => pathname === href;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`bg-card shadow-minimal fixed top-0 left-0 right-0 z-50 ${className}`}>
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-8">
          <Link href="/homepage" className="flex items-center space-x-3 flex-shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
              <svg
                className="w-6 h-6 text-primary-foreground"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-heading font-bold text-primary leading-tight">
                IPO Tracker Pro
              </span>
              <span className="text-xs font-mono text-text-intelligent leading-tight">
                Real-Time Intelligence
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-heading font-medium transition-all duration-300 ${
                  isActive(item.href)
                    ? 'bg-primary text-primary-foreground shadow-minimal'
                    : 'text-text-secondary hover:bg-surface hover:text-primary'
                }`}
              >
                {item.icon && <Icon name={item.icon as any} size={18} />}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-success/10 rounded-md">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse-data"></div>
              <span className="text-xs font-mono text-success font-medium">
                99.7% Accuracy
              </span>
            </div>
            <Link
              href="/advisory-services"
              className="px-5 py-2 bg-advisory-orange text-advisory-orange-foreground rounded-md text-sm font-heading font-semibold hover:bg-advisory-orange/90 transition-all duration-300 shadow-minimal hover:shadow-premium hover:-translate-y-0.5"
            >
              Get Advisory
            </Link>
          </div>

          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-md text-text-secondary hover:bg-surface transition-colors duration-300"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={24} />
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-card border-t border-border">
            <nav className="flex flex-col px-4 py-4 space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-md text-sm font-heading font-medium transition-all duration-300 ${
                    isActive(item.href)
                      ? 'bg-primary text-primary-foreground shadow-minimal'
                      : 'text-text-secondary hover:bg-surface hover:text-primary'
                  }`}
                >
                  {item.icon && <Icon name={item.icon as any} size={20} />}
                  <span>{item.label}</span>
                </Link>
              ))}
              <div className="pt-4 border-t border-border space-y-3">
                <div className="flex items-center justify-center space-x-2 px-3 py-2 bg-success/10 rounded-md">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse-data"></div>
                  <span className="text-xs font-mono text-success font-medium">
                    99.7% Data Accuracy
                  </span>
                </div>
                <Link
                  href="/advisory-services"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full px-5 py-3 bg-advisory-orange text-advisory-orange-foreground rounded-md text-sm font-heading font-semibold text-center hover:bg-advisory-orange/90 transition-all duration-300 shadow-minimal"
                >
                  Get Advisory Services
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;