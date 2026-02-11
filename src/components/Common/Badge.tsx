/**
 * Status Badge Component
 * Displays status indicators for agents, tasks, and system health
 */

'use client';

import React from 'react';
import clsx from 'clsx';

interface BadgeProps {
  status: 'healthy' | 'degraded' | 'unhealthy' | 'unknown' | 'success' | 'error' | 'warning' | 'info' | 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  label?: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: BadgeProps) {
  const statusConfig: Record<string, { color: string; bg: string; dotColor: string }> = {
    healthy: { color: 'text-green-700 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30', dotColor: 'bg-green-500' },
    success: { color: 'text-green-700 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30', dotColor: 'bg-green-500' },
    degraded: { color: 'text-yellow-700 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/30', dotColor: 'bg-yellow-500' },
    warning: { color: 'text-yellow-700 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/30', dotColor: 'bg-yellow-500' },
    unhealthy: { color: 'text-red-700 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30', dotColor: 'bg-red-500' },
    error: { color: 'text-red-700 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30', dotColor: 'bg-red-500' },
    unknown: { color: 'text-gray-700 dark:text-gray-400', bg: 'bg-gray-100 dark:bg-gray-800', dotColor: 'bg-gray-500' },
    info: { color: 'text-blue-700 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30', dotColor: 'bg-blue-500' },
    pending: { color: 'text-blue-700 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30', dotColor: 'bg-blue-500' },
    running: { color: 'text-blue-700 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30', dotColor: 'bg-blue-500' },
    completed: { color: 'text-green-700 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30', dotColor: 'bg-green-500' },
    failed: { color: 'text-red-700 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30', dotColor: 'bg-red-500' },
    cancelled: { color: 'text-gray-700 dark:text-gray-400', bg: 'bg-gray-100 dark:bg-gray-800', dotColor: 'bg-gray-500' },
  };

  const config = statusConfig[status];
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold',
        config.color,
        config.bg,
        className
      )}
    >
      <span className={clsx('w-2 h-2 rounded-full', config.dotColor)} />
      {displayLabel}
    </span>
  );
}

interface PriorityBadgeProps {
  priority: 1 | 2 | 3 | 4;  // 1=LOW, 2=NORMAL, 3=HIGH, 4=URGENT
  className?: string;
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const priorityConfig: Record<number, { color: string; bg: string; label: string }> = {
    1: { color: 'text-blue-700 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30', label: 'Low' },
    2: { color: 'text-yellow-700 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/30', label: 'Normal' },
    3: { color: 'text-orange-700 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/30', label: 'High' },
    4: { color: 'text-red-700 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30', label: 'Urgent' },
  };

  const config = priorityConfig[priority];

  return (
    <span
      className={clsx(
        'inline-block px-3 py-1 rounded-full text-xs font-semibold',
        config.color,
        config.bg,
        className
      )}
    >
      {config.label}
    </span>
  );
}
