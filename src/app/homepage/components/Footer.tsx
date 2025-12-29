'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const Footer = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentYear, setCurrentYear] = useState('2025');

  useEffect(() => {
    setIsHydrated(true);
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  const footerLinks = {
    platform: [
      { label: 'IPO Dashboard', href: '/ipo-listings-dashboard' },
      { label: 'IPO Calendar', href: '/ipo-calendar' },
      { label: 'Allotment Status', href: '/allotment-status-center' },
      { label: 'Advisory Services', href: '/advisory-services' },
    ],
    resources: [
      { label: 'IPO Guide', href: '#' },
      { label: 'GMP Analysis', href: '#' },
      { label: 'Market Insights', href: '#' },
      { label: 'FAQs', href: '#' },
    ],
    company: [
      { label: 'About Us', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: 'EnvelopeIcon', href: '#', label: 'Email' },
    { icon: 'PhoneIcon', href: '#', label: 'Phone' },
  ];

  if (!isHydrated) {
    return (
      <footer className="bg-primary text-primary-foreground py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center">
            <p className="text-sm opacity-80">Loading...</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-primary text-primary-foreground py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link href="/homepage" className="flex items-center space-x-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white">
                <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" fill="currentColor" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-heading font-bold leading-tight">IPO Tracker Pro</span>
                <span className="text-xs font-mono opacity-80 leading-tight">Real-Time Intelligence</span>
              </div>
            </Link>
            <p className="text-sm opacity-80 mb-4 max-w-md">
              Your trusted platform for comprehensive IPO tracking, real-time market intelligence, and expert advisory services in the Indian capital markets.
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-300"
                  aria-label={social.label}
                >
                  <Icon name={social.icon as any} size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-heading font-semibold mb-4">Platform</h3>
            <ul className="space-y-2">
              {footerLinks.platform.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm opacity-80 hover:opacity-100 transition-opacity duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-heading font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm opacity-80 hover:opacity-100 transition-opacity duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-heading font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm opacity-80 hover:opacity-100 transition-opacity duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm opacity-80 text-center md:text-left">
              © {currentYear} IPO Tracker Pro. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 text-sm opacity-80">
              <Icon name="ShieldCheckIcon" size={16} />
              <span>SEBI Registered • 99.7% Data Accuracy</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;