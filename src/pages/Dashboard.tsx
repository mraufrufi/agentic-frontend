/**
 * Dashboard Page
 * System overview with key metrics and status information
 */

'use client';

import React from 'react';
import { Card, CardHeader, CardBody } from '@/components/Common/Card';
import { StatusBadge } from '@/components/Common/Badge';
import { LoadingSpinner, SkeletonLoaders } from '@/components/Common/Loading';
import { useSystemHealth, useAgentStatus } from '@/hooks';
import { useAppStore } from '@/stores/appStore';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

export default function DashboardPage() {
  const { systemHealth, loading: healthLoading } = useSystemHealth();
  const { agents, agentsLoading } = useAgentStatus();
  const { notification } = useAppStore();

  if (healthLoading || agentsLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardBody>
              <SkeletonLoaders count={2} />
            </CardBody>
          </Card>
        ))}
      </div>
    );
  }

  const getOverallStatusIcon = () => {
    switch (systemHealth?.overallStatus) {
      case 'healthy':
        return <CheckCircleIcon className="w-8 h-8 text-green-500" />;
      case 'degraded':
        return <ExclamationIcon className="w-8 h-8 text-yellow-500" />;
      case 'unhealthy':
        return <XCircleIcon className="w-8 h-8 text-red-500" />;
      default:
        return <ChartBarIcon className="w-8 h-8 text-gray-500" />;
    }
  };

  const healthyAgents = agents.filter(a => a.status === 'healthy').length;
  const degradedAgents = agents.filter(a => a.status === 'degraded').length;
  const unhealthyAgents = agents.filter(a => a.status === 'unhealthy').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          System overview and key metrics
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Overall Status */}
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">System Status</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2 capitalize">
                  {systemHealth?.overallStatus || 'Unknown'}
                </p>
              </div>
              {getOverallStatusIcon()}
            </div>
          </CardBody>
        </Card>

        {/* Healthy Agents */}
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Healthy Services</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">
                  {healthyAgents}/{agents.length}
                </p>
              </div>
              <CheckCircleIcon className="w-8 h-8 text-green-500" />
            </div>
          </CardBody>
        </Card>

        {/* Degraded Agents */}
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Degraded Services</p>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-2">
                  {degradedAgents}
                </p>
              </div>
              <ExclamationTriangleIcon className="w-8 h-8 text-yellow-500" />
            </div>
          </CardBody>
        </Card>

        {/* Unhealthy Agents */}
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Offline Services</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-2">
                  {unhealthyAgents}
                </p>
              </div>
              <XCircleIcon className="w-8 h-8 text-red-500" />
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Agent Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Agent Services" subtitle="Status of all AI agents" />
          <CardBody className="space-y-3">
            {agents.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">No agents found</p>
            ) : (
              agents.map((agent) => (
                <div key={agent.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white capitalize">
                      {agent.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Port {agent.port}
                    </p>
                  </div>
                  <StatusBadge status={agent.status} />
                </div>
              ))
            )}
          </CardBody>
        </Card>

        {/* Infrastructure Status */}
        <Card>
          <CardHeader title="Infrastructure" subtitle="External services status" />
          <CardBody className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">PostgreSQL</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Port 5432</p>
              </div>
              <StatusBadge
                status={systemHealth?.databaseHealth === 'connected' ? 'healthy' : 'unhealthy'}
              />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Redis</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Port 6379</p>
              </div>
              <StatusBadge
                status={systemHealth?.redisHealth === 'connected' ? 'healthy' : 'unhealthy'}
              />
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
