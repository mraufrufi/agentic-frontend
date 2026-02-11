/**
 * Agentic Framework Frontend - Type Definitions
 * Comprehensive type definitions for all frontend entities
 */

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ============================================================================
// AGENT TYPES
// ============================================================================

export type AgentType = 
  | 'orchestrator'
  | 'reasoning'
  | 'execution'
  | 'tool'
  | 'knowledge'
  | 'memory'
  | 'communication'
  | 'security'
  | 'mcp';

export interface AgentStatus {
  id: string;
  name: AgentType;
  status: 'healthy' | 'degraded' | 'unhealthy' | 'unknown';
  uptime: number;
  totalRequests: number;
  errorRate: number;
  averageLatency: number;
  lastCheck: string;
  port: number;
}

export interface AgentInfo {
  id: string;
  name: AgentType;
  description: string;
  version: string;
  endpoints: string[];
  status: AgentStatus;
}

// ============================================================================
// TASK TYPES
// ============================================================================

export type TaskStatus = 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';

export interface Task {
  id: string;
  description: string;
  status: TaskStatus;
  priority: 1 | 2 | 3 | 4;  // 1=LOW, 2=NORMAL, 3=HIGH, 4=URGENT
  user_id: string;
  created_at: string;
  updated_at: string;
  result?: unknown;
  error?: string;
  metadata?: Record<string, unknown>;
  context?: Record<string, unknown>;
}

export interface CreateTaskRequest {
  description: string;
  priority: 1 | 2 | 3 | 4;  // 1=LOW, 2=NORMAL, 3=HIGH, 4=URGENT
  user_id: string;
  metadata?: Record<string, unknown>;
  context?: Record<string, unknown>;
}

export interface TaskEvent {
  taskId: string;
  type: 'created' | 'started' | 'progress' | 'completed' | 'failed';
  timestamp: string;
  data?: unknown;
}

// ============================================================================
// METRICS TYPES
// ============================================================================

export interface SystemMetrics {
  timestamp: string;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  networkIn: number;
  networkOut: number;
  activeConnections: number;
}

export interface AgentMetrics {
  agentId: string;
  name: AgentType;
  requestCount: number;
  errorCount: number;
  averageLatency: number;
  p95Latency: number;
  p99Latency: number;
  throughput: number;
  timestamp: string;
}

export interface MetricsHistory {
  system: SystemMetrics[];
  agents: AgentMetrics[];
}

// ============================================================================
// HEALTH CHECK TYPES
// ============================================================================

export interface HealthCheckResult {
  agentId: string;
  name: AgentType;
  healthy: boolean;
  uptime: number;
  lastHealthCheck: string;
  responseTime: number;
  details?: Record<string, unknown>;
}

export interface SystemHealth {
  timestamp: string;
  overallStatus: 'healthy' | 'degraded' | 'unhealthy';
  agentHealth: HealthCheckResult[];
  databaseHealth: 'connected' | 'disconnected';
  redisHealth: 'connected' | 'disconnected';
}

// ============================================================================
// API ENDPOINT TYPES
// ============================================================================

export interface ApiEndpoint {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  description: string;
  parameters?: Record<string, string>;
  requestBody?: Record<string, unknown>;
  responseBody?: Record<string, unknown>;
  authenticated: boolean;
}

export interface AgentApi {
  agentId: string;
  name: AgentType;
  port: number;
  baseUrl: string;
  endpoints: ApiEndpoint[];
}

// ============================================================================
// AUTHENTICATION TYPES
// ============================================================================

export interface AuthToken {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
  tokenType: string;
}

export interface TokenPayload {
  sub: string;
  tenantId?: string;
  iat: number;
  exp: number;
  scopes?: string[];
}

export interface ApiKey {
  id: string;
  key: string;
  name: string;
  createdAt: string;
  expiresAt?: string;
  scopes: string[];
  active: boolean;
}

// ============================================================================
// REAL-TIME TYPES
// ============================================================================

export interface RealtimeMessage {
  type: string;
  payload: unknown;
  timestamp: string;
  source: string;
}

export interface WebSocketEvent {
  event: string;
  data: unknown;
  timestamp: string;
}

// ============================================================================
// CONFIGURATION TYPES
// ============================================================================

export interface SystemConfig {
  version: string;
  environment: 'development' | 'staging' | 'production';
  orchestratorUrl: string;
  agentUrls: Record<AgentType, string>;
  features: {
    realtime: boolean;
    multiTenancy: boolean;
    monitoring: boolean;
    authentication: boolean;
  };
  limits: {
    maxTasksPerUser: number;
    maxTaskSize: number;
    maxConcurrentTasks: number;
  };
}

// ============================================================================
// UI STATE TYPES
// ============================================================================

export interface UiState {
  sidebarOpen: boolean;
  darkMode: boolean;
  selectedAgent?: AgentType;
  selectedTask?: string;
  loading: boolean;
  error?: string;
  notification?: {
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    duration?: number;
  };
}

// ============================================================================
// PAGINATION TYPES
// ============================================================================

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// ============================================================================
// FILTER TYPES
// ============================================================================

export interface TaskFilter {
  status?: TaskStatus[];
  priority?: ('low' | 'medium' | 'high' | 'critical')[];
  agentId?: string;
  createdAfter?: string;
  createdBefore?: string;
  searchQuery?: string;
}
