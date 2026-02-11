/**
 * Notification Component
 * Toast-style notifications for user feedback
 */

'use client';

import React, { useEffect } from 'react';
import { useAppStore } from '@stores/appStore';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

export default function Notification() {
  const { notification, clearNotification } = useAppStore();

  useEffect(() => {
    if (notification && notification.duration) {
      const timer = setTimeout(clearNotification, notification.duration);
      return () => clearTimeout(timer);
    }
  }, [notification, clearNotification]);

  if (!notification) return null;

  const icons = {
    success: <CheckCircleIcon className="w-6 h-6 text-green-500" />,
    error: <XCircleIcon className="w-6 h-6 text-red-500" />,
    warning: <ExclamationTriangleIcon className="w-6 h-6 text-yellow-500" />,
    info: <InformationCircleIcon className="w-6 h-6 text-blue-500" />,
  };

  const backgrounds = {
    success: 'bg-green-50 dark:bg-green-900/20',
    error: 'bg-red-50 dark:bg-red-900/20',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20',
    info: 'bg-blue-50 dark:bg-blue-900/20',
  };

  const borders = {
    success: 'border-green-200 dark:border-green-800',
    error: 'border-red-200 dark:border-red-800',
    warning: 'border-yellow-200 dark:border-yellow-800',
    info: 'border-blue-200 dark:border-blue-800',
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md animate-fade-in">
      <div
        className={`flex items-start gap-4 p-4 rounded-lg border ${backgrounds[notification.type]} ${borders[notification.type]}`}
      >
        {icons[notification.type]}
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {notification.message}
          </p>
        </div>
        <button
          onClick={clearNotification}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
