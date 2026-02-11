/**
 * API Service - Central API communication client
 * Handles all requests to Agentic Framework backend agents
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import type {
  ApiResponse,
  PaginatedResponse,
  Task,
  CreateTaskRequest,
  AgentStatus,
  SystemHealth,
  AuthToken,
  ApiKey,
} from '@types/index';

interface ApiConfig {
  baseURL: string;
  orchestratorUrl: string;
  timeout?: number;
  headers?: Record<string, string>;
}

class ApiService {
  private client: AxiosInstance;
  private orchestratorUrl: string;
  private authToken?: string;
  private apiKey?: string;

  constructor(config: ApiConfig) {
    this.orchestratorUrl = config.orchestratorUrl;
    
    this.client = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 30000,
      headers: {
        'Content-Type': 'application/json',
        ...config.headers,
      },
    });

    // Request interceptor to add auth token and API key
    this.client.interceptors.request.use((config) => {
      if (this.authToken) {
        config.headers.Authorization = `Bearer ${this.authToken}`;
      }
      if (this.apiKey) {
        config.headers['x-api-key'] = this.apiKey;
      }
      return config;
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Handle unauthorized - redirect to login
          this.clearAuth();
        }
        return Promise.reject(error);
      }
    );
  }

  // ============================================================================
  // AUTH
  // ============================================================================

  setAuthToken(token: string): void {
    this.authToken = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
  }

  setApiKey(apiKey: string): void {
    this.apiKey = apiKey;
    if (typeof window !== 'undefined') {
      localStorage.setItem('apiKey', apiKey);
    }
  }

  getApiKey(): string | undefined {
    return this.apiKey;
  }

  clearAuth(): void {
    this.authToken = undefined;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
  }

  clearApiKey(): void {
    this.apiKey = undefined;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('apiKey');
    }
  }

  restoreAuth(): void {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('authToken');
      if (token) {
        this.authToken = token;
      }
      const apiKey = localStorage.getItem('apiKey');
      if (apiKey) {
        this.apiKey = apiKey;
      }
    }
  }

  async authenticateWithApiKey(apiKey: string): Promise<AuthToken> {
    const response = await this.client.post<ApiResponse<AuthToken>>(
      `${this.orchestratorUrl}/security/authenticate`,
      { apiKey }
    );
    
    if (response.data.data) {
      this.setAuthToken(response.data.data.accessToken);
      return response.data.data;
    }
    throw new Error('Failed to authenticate');
  }

  // ============================================================================
  // ORCHESTRATOR API
  // ============================================================================

  async getSystemHealth(): Promise<SystemHealth> {
    const response = await this.client.get<ApiResponse<SystemHealth>>(
      `${this.orchestratorUrl}/health`
    );
    if (response.data.data) return response.data.data;
    throw new Error('Failed to fetch system health');
  }

  async getAgentsStatus(): Promise<AgentStatus[]> {
    const response = await this.client.get<ApiResponse<AgentStatus[]>>(
      `${this.orchestratorUrl}/agents/status`
    );
    if (response.data.data) return response.data.data;
    throw new Error('Failed to fetch agent status');
  }

  // ============================================================================
  // TASK MANAGEMENT
  // ============================================================================

  private mapPriorityToEnum(priority: 1 | 2 | 3 | 4): number {
    return priority; // Already an integer enum value
  }

  async createTask(request: CreateTaskRequest): Promise<Task> {
    const response = await this.client.post<ApiResponse<Task>>(
      `${this.orchestratorUrl}/api/v1/tasks`,
      {
        description: request.description,
        priority: this.mapPriorityToEnum(request.priority),
        user_id: request.user_id || 'default-user',
        metadata: request.metadata,
        context: request.context,
      }
    );
    if (response.data.data) return response.data.data;
    throw new Error('Failed to create task');
  }

  async getTask(taskId: string): Promise<Task> {
    const response = await this.client.get<ApiResponse<Task>>(
      `${this.orchestratorUrl}/api/v1/tasks/${taskId}`
    );
    if (response.data.data) return response.data.data;
    throw new Error('Failed to fetch task');
  }

  async listTasks(
    page: number = 1,
    limit: number = 20,
    offset: number = 0,
    filters?: Record<string, unknown>
  ): Promise<PaginatedResponse<Task>> {
    const params = new URLSearchParams();
    params.append('limit', limit.toString());
    params.append('offset', offset.toString());
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, String(value));
        }
      });
    }

    const response = await this.client.get<ApiResponse<Task[]>>(
      `${this.orchestratorUrl}/api/v1/tasks?${params.toString()}`
    );
    if (response.data.data) {
      return {
        items: response.data.data,
        total: response.data.data.length,
        page,
        pageSize: limit,
        totalPages: Math.ceil(response.data.data.length / limit),
      };
    }
    throw new Error('Failed to fetch tasks');
  }

  // Note: The following methods are not supported by the backend API
  // async updateTask(taskId: string, updates: Partial<Task>): Promise<Task> { ... }
  // async cancelTask(taskId: string): Promise<Task> { ... }
  // async deleteTask(taskId: string): Promise<void> { ... }

  // ============================================================================
  // AGENT-SPECIFIC OPERATIONS
  // ============================================================================

  async callAgent(
    agentType: string,
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
    data?: unknown
  ): Promise<unknown> {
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

    const agentUrl = `http://localhost:${agentPorts[agentType] || 18000}`;
    
    try {
      const response = await this.client({
        method,
        url: `${agentUrl}${endpoint}`,
        data,
      });
      return response.data;
    } catch (error) {
      console.error(`Failed to call agent ${agentType}:`, error);
      throw error;
    }
  }

  // ============================================================================
  // ERROR HANDLING
  // ============================================================================

  getErrorMessage(error: unknown): string {
    if (error instanceof AxiosError) {
      return error.response?.data?.error || error.message || 'An error occurred';
    }
    if (error instanceof Error) {
      return error.message;
    }
    return 'An unexpected error occurred';
  }
}

// ============================================================================
// SINGLETON INSTANCE
// ============================================================================

let apiService: ApiService | null = null;

export function initializeApiService(config: ApiConfig): ApiService {
  if (!apiService) {
    apiService = new ApiService(config);
    apiService.restoreAuth();
  }
  return apiService;
}

export function getApiService(): ApiService {
  if (!apiService) {
    const config: ApiConfig = {
      baseURL: 'http://localhost:3000/api',
      orchestratorUrl: 'http://localhost:18000',
    };
    return initializeApiService(config);
  }
  return apiService;
}

export default ApiService;
