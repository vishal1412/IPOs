'use client';

import React from 'react';
import Link from 'next/link';

export default function AdminHeader() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/homepage" className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">IPO Tracker Pro</span>
            </Link>
            <span className="ml-4 px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
              ADMIN PANEL
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="/homepage"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              View Site
            </Link>
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}