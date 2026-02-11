/**
 * Custom Hooks - Reusable React hooks for common operations
 */

'use client';

import { useEffect, useState, useCallback } from 'react';
import { getApiService } from '@services/api';
import { getWebSocketService } from '@services/websocket';
import { useAppStore } from '@stores/appStore';
import type { Task, AgentStatus, SystemHealth } from '@types/index';

/**
 * Hook for fetching tasks with pagination and filters
 */
export function useTasks(page: number = 1, pageSize: number = 20) {
  const { tasks, tasksLoading, setTasks, setTasksLoading, error, setError } = useAppStore();
  const api = getApiService();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setTasksLoading(true);
        const data = await api.listTasks(page, pageSize);
        setTasks(data.items);
        setError(undefined);
      } catch (err) {
        const errorMessage = api.getErrorMessage(err);
        setError(errorMessage);
        console.error('Failed to fetch tasks:', err);
      } finally {
        setTasksLoading(false);
      }
    };

    fetchTasks();
  }, [page, pageSize, setTasks, setTasksLoading, setError, api]);

  return { tasks, tasksLoading, error };
}

/**
 * Hook for creating a new task
 */
export function useCreateTask() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const { addTask } = useAppStore();
  const api = getApiService();

  const createTask = useCallback(
    async (description: string, priority: 1 | 2 | 3 | 4 = 2, userId?: string) => {
      try {
        setLoading(true);
        const task = await api.createTask({
          description,
          priority: priority,
          user_id: userId || 'frontend-user',
        });
        addTask(task);
        setError(undefined);
        return task;
      } catch (err) {
        const errorMessage = api.getErrorMessage(err);
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [addTask, api]
  );

  return { createTask, loading, error };
}

/**
 * Hook for fetching agent status
 */
export function useAgentStatus() {
  const { agents, agentsLoading, setAgents, setAgentsLoading, error, setError } = useAppStore();
  const api = getApiService();

  const fetchAgentStatus = useCallback(async () => {
    try {
      setAgentsLoading(true);
      const agentStatus = await api.getAgentsStatus();
      setAgents(agentStatus);
      setError(undefined);
    } catch (err) {
      const errorMessage = api.getErrorMessage(err);
      setError(errorMessage);
      console.error('Failed to fetch agent status:', err);
    } finally {
      setAgentsLoading(false);
    }
  }, [setAgents, setAgentsLoading, setError, api]);

  useEffect(() => {
    fetchAgentStatus();
    const interval = setInterval(fetchAgentStatus, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, [fetchAgentStatus]);

  return { agents, agentsLoading, error, refetch: fetchAgentStatus };
}

/**
 * Hook for monitoring system health
 */
export function useSystemHealth() {
  const { systemHealth, setSystemHealth, setError } = useAppStore();
  const [loading, setLoading] = useState(false);
  const api = getApiService();

  const fetchHealth = useCallback(async () => {
    try {
      setLoading(true);
      const health = await api.getSystemHealth();
      setSystemHealth(health);
      setError(undefined);
    } catch (err) {
      const errorMessage = api.getErrorMessage(err);
      setError(errorMessage);
      console.error('Failed to fetch system health:', err);
    } finally {
      setLoading(false);
    }
  }, [setSystemHealth, setError, api]);

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 15000); // Refresh every 15s
    return () => clearInterval(interval);
  }, [fetchHealth]);

  return { systemHealth, loading, refetch: fetchHealth };
}

/**
 * Hook for real-time task updates
 */
export function useTaskRealtime(taskId: string) {
  const [taskData, setTaskData] = useState<Partial<Task>>();
  const [events, setEvents] = useState<any[]>([]);
  const ws = getWebSocketService();

  useEffect(() => {
    const unsubscribe = ws.subscribeToTask(taskId, (data) => {
      setTaskData((prev) => ({ ...prev, ...data }));
      setEvents((prev) => [...prev, data]);
    });

    ws.startTaskStream(taskId);

    return () => {
      unsubscribe();
      ws.stopTaskStream(taskId);
    };
  }, [taskId, ws]);

  return { taskData, events };
}

/**
 * Hook for real-time agent monitoring
 */
export function useAgentRealtime(agentType: string) {
  const [agentData, setAgentData] = useState<Partial<AgentStatus>>();
  const ws = getWebSocketService();

  useEffect(() => {
    const unsubscribe = ws.subscribeToAgent(agentType, (data) => {
      setAgentData((prev) => ({ ...prev, ...data }));
    });

    ws.startAgentMonitoring(agentType);

    return () => {
      unsubscribe();
      ws.stopAgentMonitoring(agentType);
    };
  }, [agentType, ws]);

  return { agentData };
}

/**
 * Hook for real-time metrics
 */
export function useMetricsRealtime() {
  const [metrics, setMetrics] = useState<any>();
  const ws = getWebSocketService();

  useEffect(() => {
    const unsubscribe = ws.subscribeToMetrics((data) => {
      setMetrics(data);
    });

    ws.startMetricsStream();

    return () => {
      unsubscribe();
      ws.stopMetricsStream();
    };
  }, [ws]);

  return { metrics };
}

/**
 * Hook for WebSocket connection management
 */
export function useWebSocket() {
  const [connected, setConnected] = useState(false);
  const ws = getWebSocketService();

  useEffect(() => {
    const handleConnectionChange = (data: any) => {
      setConnected(data.connected);
    };

    const unsubscribe = ws.subscribe('connection', handleConnectionChange);

    if (!ws.isSocketConnected()) {
      ws.connect().catch((err) => {
        console.error('Failed to connect WebSocket:', err);
      });
    } else {
      setConnected(true);
    }

    return () => {
      unsubscribe();
    };
  }, [ws]);

  return { connected };
}

/**
 * Hook for task status updates
 */
export function useTaskStatus(taskId: string) {
  const [status, setStatus] = useState<string>('unknown');
  const api = getApiService();

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const task = await api.getTask(taskId);
        setStatus(task.status);
      } catch (err) {
        console.error('Failed to fetch task status:', err);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 5000); // Refresh every 5s

    return () => clearInterval(interval);
  }, [taskId, api]);

  return { status };
}
