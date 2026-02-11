'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardBody, CardFooter } from '@/components/Common/Card';
import { Button } from '@/components/Common/Button';
import { useAppStore } from '@/stores/appStore';

export default function SettingsPage() {
  const { darkMode, toggleDarkMode, clearAuth } = useAppStore();
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Configure application preferences and settings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme Settings */}
        <Card>
          <CardHeader title="Theme" subtitle="Appearance settings" />
          <CardBody className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Dark Mode</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Enable dark theme
                </p>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`relative inline-flex items-center w-12 h-6 rounded-full transition ${
                  darkMode ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block w-5 h-5 transform rounded-full bg-white transition ${
                    darkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </CardBody>
        </Card>

        {/* API Key */}
        <Card>
          <CardHeader title="API Configuration" subtitle="API credentials" />
          <CardBody className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                API Key
              </label>
              <div className="flex gap-2">
                <input
                  type={showApiKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter your API key"
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                  {showApiKey ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
          </CardBody>
          <CardFooter>
            <Button variant="primary" className="w-full justify-center">
              Save API Key
            </Button>
          </CardFooter>
        </Card>

        {/* System Settings */}
        <Card>
          <CardHeader title="System" subtitle="System configuration" />
          <CardBody className="space-y-3">
            <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">API Endpoint</p>
              <p className="font-semibold text-gray-900 dark:text-white mt-1">
                http://localhost:18000
              </p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Version</p>
              <p className="font-semibold text-gray-900 dark:text-white mt-1">
                0.1.0
              </p>
            </div>
          </CardBody>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader title="Security" subtitle="Authentication and security" />
          <CardBody className="space-y-3">
            <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">Session Status</p>
              <p className="font-semibold text-green-600 dark:text-green-400 mt-1">
                Authenticated
              </p>
            </div>
          </CardBody>
          <CardFooter>
            <Button
              variant="danger"
              onClick={clearAuth}
              className="w-full justify-center"
            >
              Logout
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* About */}
      <Card>
        <CardHeader title="About" subtitle="Application information" />
        <CardBody className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
          <p>
            <strong>Agentic Framework Frontend</strong> v0.1.0
          </p>
          <p>
            A comprehensive frontend application for the Agentic Framework, enabling
            users to manage, monitor, and interact with a multi-agent AI orchestration
            system.
          </p>
          <p>
            <strong>Built with:</strong> Next.js, React, TypeScript, Tailwind CSS
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
