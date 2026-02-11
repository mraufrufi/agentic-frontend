/**
 * Loading Component
 * Reusable loading spinner and skeleton loaders
 */

'use client';

import React from 'react';
import clsx from 'clsx';

export function LoadingSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={clsx('flex items-center justify-center', className)}>
      <div className={clsx('animate-spin text-blue-500', sizeClasses[size])}>
        <svg
          className="w-full h-full"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    </div>
  );
}

export function SkeletonLoader({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'bg-gray-200 dark:bg-gray-700 rounded animate-pulse',
        className
      )}
    />
  );
}

interface SkeletonsProps {
  count?: number;
  height?: string;
  className?: string;
}

export function SkeletonLoaders({ count = 3, height = 'h-6', className }: SkeletonsProps) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonLoader key={i} className={clsx(height, className)} />
      ))}
    </div>
  );
}

export function LoadingPage() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <LoadingSpinner size="lg" className="mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      </div>
    </div>
  );
}

export function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4">
          <SkeletonLoader className="h-12 w-32 mb-4" />
          <SkeletonLoaders count={3} className="w-full" />
        </div>
      ))}
    </div>
  );
}
