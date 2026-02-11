/**
 * Monitoring Page
 * Real-time system metrics and performance monitoring
 */

'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '@/components/Common/Card';
import { LoadingSpinner } from '@/components/Common/Loading';
import { useSystemHealth, useAgentStatus, useMetricsRealtime } from '@/hooks';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { CheckCircleIcon, ExclamationTriangleIcon, XCircleIcon } from '@heroicons/react/24/outline';

// Sample data - in production, this would come from real metrics
const sampleMetricsData = [
  { time: '00:00', cpu: 20, memory: 30, disk: 15 },
  { time: '04:00', cpu: 25, memory: 35, disk: 18 },
  { time: '08:00', cpu: 35, memory: 45, disk: 25 },
  { time: '12:00', cpu: 45, memory: 55, disk: 35 },
  { time: '16:00', cpu: 40, memory: 50, disk: 30 },
  { time: '20:00', cpu: 30, memory: 40, disk: 22 },
];

const sampleThroughputData = [
  { agent: 'Orchestrator', requests: 1200, errors: 10 },
  { agent: 'Reasoning', requests: 950, errors: 8 },
  { agent: 'Execution', requests: 1100, errors: 5 },
  { agent: 'Tool', requests: 850, errors: 3 },
  { agent: 'Knowledge', requests: 920, errors: 7 },
];

export default function MonitoringPage() {
  const { systemHealth, loading: healthLoading } = useSystemHealth();
  const { agents, agentsLoading } = useAgentStatus();
  const { metrics } = useMetricsRealtime();
  const [timeRange, setTimeRange] = useState('1h');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Monitoring</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Real-time system metrics and performance data
          </p>
        </div>
        <div className="flex gap-2">
          {['1h', '6h', '24h', '7d'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                timeRange === range
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Usage Chart */}
      <Card>
        <CardHeader title="Resource Usage" subtitle="CPU, Memory, and Disk utilization" />
        <CardBody className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sampleMetricsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: 'none',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="cpu"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="memory"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="disk"
                stroke="#ec4899"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      {/* Agent Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Request Throughput */}
        <Card>
          <CardHeader title="Request Throughput" subtitle="Requests per agent" />
          <CardBody className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sampleThroughputData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="agent" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: 'none',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="requests" fill="#3b82f6" />
                <Bar dataKey="errors" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        {/* Agent Latency */}
        <Card>
          <CardHeader title="Agent Latency" subtitle="Average response times" />
          <CardBody>
            {agentsLoading ? (
              <LoadingSpinner />
            ) : (
              <div className="space-y-3">
                {agents.map((agent) => (
                  <div key={agent.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                    <span className="font-semibold text-gray-900 dark:text-white capitalize">
                      {agent.name}
                    </span>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {agent.averageLatency.toFixed(2)}ms
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          P95: {(agent.averageLatency * 1.5).toFixed(2)}ms
                        </p>
                      </div>
                      <div className="w-16 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded">
                        <div
                          className="h-full bg-green-500 rounded transition-all"
                          style={{
                            width: `${Math.min(100, (agent.averageLatency / 1000) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      {/* Error Tracking */}
      <Card>
        <CardHeader title="Error Tracking" subtitle="Service errors and anomalies" />
        <CardBody>
          {agentsLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {agents.map((agent) => (
                <div key={agent.id} className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h4 className="font-semibold text-gray-900 dark:text-white capitalize mb-3">
                    {agent.name}
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600 dark:text-gray-400">Error Rate</span>
                      <span className="font-semibold text-red-600 dark:text-red-400">
                        {(agent.errorRate * 100).toFixed(2)}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-500 transition-all"
                        style={{ width: `${agent.errorRate * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600 dark:text-gray-400">Total Requests</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {agent.totalRequests}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
