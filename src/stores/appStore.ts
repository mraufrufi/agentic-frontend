/**
 * App Store - Zustand state management
 * Central state management for the frontend application
 */

import { create } from 'zustand';
import type {
  Task,
  AgentStatus,
  SystemHealth,
  UiState,
  ApiKey,
  AuthToken,
} from '@types/index';

interface AppState {
  // Auth
  authToken?: string;
  apiKey?: string;
  isAuthenticated: boolean;
  setAuthToken: (token: string) => void;
  setApiKey: (key: string) => void;
  clearAuth: () => void;

  // Tasks
  tasks: Task[];
  selectedTask?: Task;
  tasksLoading: boolean;
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  removeTask: (taskId: string) => void;
  setSelectedTask: (task?: Task) => void;
  setTasksLoading: (loading: boolean) => void;

  // Agents
  agents: AgentStatus[];
  agentsLoading: boolean;
  setAgents: (agents: AgentStatus[]) => void;
  updateAgent: (agent: AgentStatus) => void;
  setAgentsLoading: (loading: boolean) => void;

  // System Health
  systemHealth?: SystemHealth;
  setSystemHealth: (health: SystemHealth) => void;

  // UI State
  sidebarOpen: boolean;
  darkMode: boolean;
  toggleSidebar: () => void;
  toggleDarkMode: () => void;
  setSidebarOpen: (open: boolean) => void;
  setDarkMode: (dark: boolean) => void;

  // Notifications
  notification?: {
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    duration?: number;
  };
  showNotification: (
    message: string,
    type?: 'success' | 'error' | 'warning' | 'info',
    duration?: number
  ) => void;
  clearNotification: () => void;

  // Loading States
  isLoading: boolean;
  error?: string;
  setLoading: (loading: boolean) => void;
  setError: (error?: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Auth
  isAuthenticated: false,
  setAuthToken: (token: string) =>
    set({
      authToken: token,
      isAuthenticated: true,
    }),
  setApiKey: (key: string) =>
    set({
      apiKey: key,
      isAuthenticated: true,
    }),
  clearAuth: () =>
    set({
      authToken: undefined,
      apiKey: undefined,
      isAuthenticated: false,
    }),

  // Tasks
  tasks: [],
  tasksLoading: false,
  setTasks: (tasks: Task[]) => set({ tasks }),
  addTask: (task: Task) =>
    set((state) => ({
      tasks: [task, ...state.tasks],
    })),
  updateTask: (task: Task) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === task.id ? task : t)),
    })),
  removeTask: (taskId: string) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== taskId),
    })),
  setSelectedTask: (task?: Task) => set({ selectedTask: task }),
  setTasksLoading: (loading: boolean) => set({ tasksLoading: loading }),

  // Agents
  agents: [],
  agentsLoading: false,
  setAgents: (agents: AgentStatus[]) => set({ agents }),
  updateAgent: (agent: AgentStatus) =>
    set((state) => ({
      agents: state.agents.map((a) => (a.id === agent.id ? agent : a)),
    })),
  setAgentsLoading: (loading: boolean) => set({ agentsLoading: loading }),

  // System Health
  setSystemHealth: (health: SystemHealth) => set({ systemHealth: health }),

  // UI State
  sidebarOpen: true,
  darkMode: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
  setDarkMode: (dark: boolean) => set({ darkMode: dark }),

  // Notifications
  showNotification: (message: string, type = 'info', duration = 3000) =>
    set({
      notification: { type, message, duration },
    }),
  clearNotification: () => set({ notification: undefined }),

  // Loading States
  isLoading: false,
  setLoading: (loading: boolean) => set({ isLoading: loading }),
  setError: (error?: string) => set({ error }),
}));

export default useAppStore;
