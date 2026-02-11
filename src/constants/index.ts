/**
 * Application Constants
 * Shared constants and configuration values
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  ORCHESTRATOR_URL: 'http://localhost:18000',
  WS_URL: process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:18000',
  TIMEOUT: 30000,
};

// Agent Ports
export const AGENT_PORTS: Record<string, number> = {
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

// Agent Descriptions
export const AGENT_DESCRIPTIONS: Record<string, string> = {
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

// Task Status
export const TASK_STATUS = {
  PENDING: 'pending',
  RUNNING: 'running',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
} as const;

// Task Priority
export const TASK_PRIORITY = {
  LOW: 1,
  NORMAL: 2,
  HIGH: 3,
  URGENT: 4,
} as const;

export const TASK_PRIORITY_LABELS = {
  1: 'Low',
  2: 'Normal',
  3: 'High',
  4: 'Urgent',
} as const;

// Health Status
export const HEALTH_STATUS = {
  HEALTHY: 'healthy',
  DEGRADED: 'degraded',
  UNHEALTHY: 'unhealthy',
  UNKNOWN: 'unknown',
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

// Cache Duration (in ms)
export const CACHE_DURATION = {
  SHORT: 30 * 1000, // 30 seconds
  MEDIUM: 5 * 60 * 1000, // 5 minutes
  LONG: 30 * 60 * 1000, // 30 minutes
} as const;

// Polling Intervals (in ms)
export const POLL_INTERVAL = {
  HEALTH: 15 * 1000, // 15 seconds
  AGENTS: 30 * 1000, // 30 seconds
  TASKS: 5 * 1000, // 5 seconds
  METRICS: 10 * 1000, // 10 seconds
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  API_KEY: 'api_key',
  DARK_MODE: 'dark_mode',
  SIDEBAR_OPEN: 'sidebar_open',
  USER_PREFERENCES: 'user_preferences',
} as const;

// Date Formats
export const DATE_FORMATS = {
  SHORT: 'MMM dd, yyyy',
  LONG: 'MMMM dd, yyyy',
  FULL: 'EEEE, MMMM dd, yyyy',
  TIME: 'HH:mm:ss',
  DATETIME: 'MMM dd, yyyy HH:mm',
  ISO: "yyyy-MM-dd'T'HH:mm:ss'Z'",
} as const;

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection failed. Please check your connection.',
  UNAUTHORIZED: 'Unauthorized. Please log in again.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error occurred. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  TIMEOUT: 'Request timeout. Please try again.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  CREATED: 'Successfully created.',
  UPDATED: 'Successfully updated.',
  DELETED: 'Successfully deleted.',
  SAVED: 'Changes saved successfully.',
} as const;

// Theme Colors
export const THEME_COLORS = {
  PRIMARY: '#3b82f6',
  SECONDARY: '#8b5cf6',
  SUCCESS: '#10b981',
  WARNING: '#f59e0b',
  DANGER: '#ef4444',
  INFO: '#06b6d4',
  LIGHT: '#f3f4f6',
  DARK: '#1f2937',
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/',
  TASKS: '/tasks',
  SERVICES: '/services',
  MONITOR: '/monitor',
  EXPLORER: '/explorer',
  SETTINGS: '/settings',
  LOGIN: '/login',
} as const;

// Feature Flags
export const FEATURES = {
  REALTIME: process.env.NEXT_PUBLIC_ENABLE_REALTIME !== 'false',
  MONITORING: process.env.NEXT_PUBLIC_ENABLE_MONITORING !== 'false',
  API_EXPLORER: process.env.NEXT_PUBLIC_ENABLE_API_EXPLORER !== 'false',
} as const;

// Environment
export const ENVIRONMENT = (process.env.NEXT_PUBLIC_APP_ENV || 'development') as
  | 'development'
  | 'staging'
  | 'production';

export const isDevelopment = ENVIRONMENT === 'development';
export const isProduction = ENVIRONMENT === 'production';
export const isStaging = ENVIRONMENT === 'staging';
