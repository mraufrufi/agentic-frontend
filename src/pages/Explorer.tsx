/**
 * API Explorer Page
 * Interactive API endpoint browser and testing tool
 */

'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '@/components/Common/Card';
import { Button } from '@/components/Common/Button';
import { StatusBadge } from '@/components/Common/Badge';
import { useAgentStatus } from '@/hooks';
import { getApiService } from '@/services/api';

interface Endpoint {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  description: string;
}

// Sample endpoints for each agent
const endpointMap: Record<string, Endpoint[]> = {
  orchestrator: [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/agents/status', method: 'GET', description: 'Get all agents status' },
    { path: '/tasks', method: 'GET', description: 'List all tasks' },
    { path: '/tasks', method: 'POST', description: 'Create a new task' },
  ],
  reasoning: [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/analyze', method: 'POST', description: 'Analyze input' },
    { path: '/reason', method: 'POST', description: 'Perform reasoning' },
  ],
  execution: [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/execute', method: 'POST', description: 'Execute task' },
    { path: '/status/:taskId', method: 'GET', description: 'Get execution status' },
  ],
  tool: [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/tools', method: 'GET', description: 'List available tools' },
    { path: '/invoke', method: 'POST', description: 'Invoke a tool' },
  ],
  knowledge: [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/search', method: 'POST', description: 'Search knowledge base' },
    { path: '/store', method: 'POST', description: 'Store knowledge' },
  ],
  memory: [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/recall', method: 'POST', description: 'Recall from memory' },
    { path: '/store', method: 'POST', description: 'Store in memory' },
  ],
  communication: [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/send', method: 'POST', description: 'Send message' },
    { path: '/broadcast', method: 'POST', description: 'Broadcast message' },
  ],
  security: [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/authenticate', method: 'POST', description: 'Authenticate' },
    { path: '/verify', method: 'POST', description: 'Verify token' },
  ],
  mcp: [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/resources', method: 'GET', description: 'List resources' },
    { path: '/call', method: 'POST', description: 'Call MCP function' },
  ],
};

export default function ExplorerPage() {
  const { agents, agentsLoading } = useAgentStatus();
  const [selectedAgent, setSelectedAgent] = useState<string>(agents[0]?.name || '');
  const [selectedEndpoint, setSelectedEndpoint] = useState<Endpoint | null>(null);
  const [requestBody, setRequestBody] = useState('{}');
  const [response, setResponse] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const api = getApiService();

  const currentEndpoints = endpointMap[selectedAgent] || [];

  const handleTestEndpoint = async () => {
    if (!selectedEndpoint || !selectedAgent) return;

    try {
      setLoading(true);
      const agentPorts: Record<string, number> = {
        orchestrator: 18000,
        reasoning: 18001,
        execution: 18002,
        tool: 18003,
        knowledge: 18004,
        memory: 18005,
        communication: 18006,
        security: 18007,
        mcp: 18008,
      };

      const agentUrl = `http://localhost:${agentPorts[selectedAgent]}`;
      const fullUrl = `${agentUrl}${selectedEndpoint.path}`;

      const data =
        selectedEndpoint.method !== 'GET'
          ? JSON.parse(requestBody)
          : undefined;

      const result = await api.callAgent(
        selectedAgent,
        selectedEndpoint.path,
        selectedEndpoint.method,
        data
      );

      setResponse(result);
    } catch (error) {
      setResponse({ error: String(error) });
    } finally {
      setLoading(false);
    }
  };

  const methodColors: Record<string, string> = {
    GET: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    POST: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    PUT: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
    DELETE: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          API Explorer
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Interactive API endpoint testing tool
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Service List */}
        <Card className="lg:col-span-1">
          <CardHeader title="Services" />
          <CardBody className="space-y-2 max-h-96 overflow-y-auto">
            {agentsLoading ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">Loading...</p>
            ) : (
              agents.map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => {
                    setSelectedAgent(agent.name);
                    setSelectedEndpoint(null);
                  }}
                  className={`w-full text-left px-4 py-2 rounded-lg transition ${
                    selectedAgent === agent.name
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <p className="font-semibold capitalize">{agent.name}</p>
                  <StatusBadge status={agent.status} className="mt-1" />
                </button>
              ))
            )}
          </CardBody>
        </Card>

        {/* Explorer */}
        <div className="lg:col-span-3 space-y-6">
          {/* Endpoints List */}
          <Card>
            <CardHeader title="Endpoints" subtitle={`${selectedAgent} service`} />
            <CardBody className="space-y-2">
              {currentEndpoints.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  No endpoints available
                </p>
              ) : (
                currentEndpoints.map((endpoint, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedEndpoint(endpoint)}
                    className={`w-full text-left p-3 rounded-lg border transition ${
                      selectedEndpoint === endpoint
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          methodColors[endpoint.method]
                        }`}
                      >
                        {endpoint.method}
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white text-sm">
                          {endpoint.path}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {endpoint.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </CardBody>
          </Card>

          {/* Request/Response */}
          {selectedEndpoint && (
            <Card>
              <CardHeader title="Test Request" />
              <CardBody className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Request Body (JSON)
                  </label>
                  <textarea
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    rows={5}
                  />
                </div>

                <Button
                  onClick={handleTestEndpoint}
                  loading={loading}
                  className="w-full justify-center"
                >
                  Send Request
                </Button>

                {response && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Response
                    </label>
                    <pre className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono text-sm overflow-x-auto max-h-64 overflow-y-auto">
                      {JSON.stringify(response, null, 2)}
                    </pre>
                  </div>
                )}
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
