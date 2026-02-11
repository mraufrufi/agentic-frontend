/**
 * Sidebar Component
 * Navigation menu with links to different sections
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@stores/appStore';
import {
  HomeIcon,
  CheckCircleIcon,
  EyeIcon,
  SparklesIcon,
  ChartBarIcon,
  Cog8ToothIcon,
} from '@heroicons/react/24/outline';

const navItems = [
  {
    href: '/',
    label: 'Dashboard',
    icon: HomeIcon,
  },
  {
    href: '/tasks',
    label: 'Tasks',
    icon: CheckCircleIcon,
  },
  {
    href: '/services',
    label: 'Services',
    icon: SparklesIcon,
  },
  {
    href: '/monitor',
    label: 'Monitoring',
    icon: ChartBarIcon,
  },
  {
    href: '/explorer',
    label: 'API Explorer',
    icon: EyeIcon,
  },
  {
    href: '/settings',
    label: 'Settings',
    icon: Cog8ToothIcon,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen } = useAppStore();

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => {
            // This would normally be a close sidebar handler
          }}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed md:static inset-y-0 left-0 w-64 bg-gray-900 text-white transition-transform duration-300 z-30 overflow-y-auto`}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold">AF</span>
            </div>
            <div>
              <h2 className="font-bold text-lg">Agentic</h2>
              <p className="text-xs text-gray-400">Framework</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <p className="text-xs text-gray-400">Status</p>
              <p className="text-green-400 text-sm font-semibold">System Online</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
          </div>
        </div>
      </aside>
    </>
  );
}
