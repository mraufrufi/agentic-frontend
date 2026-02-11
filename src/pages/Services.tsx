/**
 * Services Page
 * Overview of all agent services and their details
 */

'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '@/components/Common/Card';
import { StatusBadge } from '@/components/Common/Badge';
import { Button } from '@/components/Common/Button';
import { LoadingSpinner } from '@/components/Common/Loading';
import { useAgentStatus } from '@/hooks';
import { CheckCircleIcon, ExclamationTriangleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const agentDescriptions: Record<string, string> = {
  orchestrator: 'Coordinates all agent activities and manages workflow execution',
  reasoning: 'Provides logical reasoning and decision-making capabilities',
  execution: 'Executes planned tasks and manages task lifecycle',
  tool: 'Provides access to external tools and APIs',
  knowledge: 'Manages knowledge base and semantic search',
  memory: 'Handles memory persistence and recall',
  communication: 'Manages inter-agent and external communication',
  security: 'Handles authentication and authorization',
  mcp: 'Model Context Protocol server for integration',
};

export default function ServicesPage() {
  const { agents, agentsLoading, refetch } = useAgentStatus();
  const [expandedAgent, setExpandedAgent] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Services</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            AI agent services and their configuration
          </p>
        </div>
        <Button onClick={refetch} variant="secondary">
          Refresh Status
        </Button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agentsLoading ? (
          Array.from({ length: 9 }).map((_, i) => (
            <Card key={i}>
              <CardBody className="h-48">
                <LoadingSpinner />
              </CardBody>
            </Card>
          ))
        ) : (
          agents.map((agent) => (
            <Card
              key={agent.id}
              className="cursor-pointer hover:shadow-md transition"
              onClick={() =>
                setExpandedAgent(expandedAgent === agent.id ? null : agent.id)
              }
            >
              <CardHeader
                title={agent.name.charAt(0).toUpperCase() + agent.name.slice(1)}
                action={<StatusBadge status={agent.status} />}
              />
              <CardBody>
                <div className="space-y-3">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {agentDescriptions[agent.name] || 'Agent service'}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Port</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {agent.port}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Uptime</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {Math.floor(agent.uptime / 3600)}h
                      </p>
                    </div>
                  </div>

                  {expandedAgent === agent.id && (
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600 dark:text-gray-400">
                          Requests
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {agent.totalRequests}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600 dark:text-gray-400">
                          Error Rate
                        </span>
                        <span
                          className={`font-semibold ${
                            agent.errorRate > 0.05
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-green-600 dark:text-green-400'
                          }`}
                        >
                          {(agent.errorRate * 100).toFixed(2)}%
                        </span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600 dark:text-gray-400">
                          Avg Latency
                        </span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {agent.averageLatency.toFixed(2)}ms
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </CardBody>
            </Card>
          ))
        )}
      </div>

      {/* Detailed Information */}
      <Card>
        <CardHeader title="Service Details" subtitle="Comprehensive agent information" />
        <CardBody>
          {agentsLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      Service
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      Requests
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      Errors
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                      Latency
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {agents.map((agent) => (
                    <tr
                      key={agent.id}
                      className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900/50"
                    >
                      <td className="py-3 px-4 font-semibold text-gray-900 dark:text-white capitalize">
                        {agent.name}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={agent.status} />
                      </td>
                      <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                        {agent.totalRequests}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`font-semibold ${
                            agent.errorRate > 0.05
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-green-600 dark:text-green-400'
                          }`}
                        >
                          {(agent.errorRate * 100).toFixed(2)}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                        {agent.averageLatency.toFixed(2)}ms
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
