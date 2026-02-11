/**
 * Main Layout Component
 * Provides the base layout structure with header, sidebar, and main content area
 */

'use client';

import React, { useEffect } from 'react';
import { useAppStore } from '@stores/appStore';
import { initializeApiService } from '@services/api';
import Header from '@components/Header';
import Sidebar from '@components/Sidebar';
import Notification from '@components/Notification';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { sidebarOpen, darkMode } = useAppStore();

  useEffect(() => {
    // Initialize API service on mount
    initializeApiService({
      baseURL: 'http://localhost:3000/api',
      orchestratorUrl: 'http://localhost:18000',
    });

    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="flex h-screen bg-light dark:bg-dark">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Notification */}
      <Notification />
    </div>
  );
}
