/**
 * WebSocket Service - Real-time communication client
 * Handles WebSocket connections for real-time task updates and metrics
 */

import { io, Socket } from 'socket.io-client';
import type { RealtimeMessage, WebSocketEvent } from '@types/index';

interface WebSocketConfig {
  url: string;
  autoConnect?: boolean;
  reconnection?: boolean;
  reconnectionDelay?: number;
  reconnectionDelayMax?: number;
  reconnectionAttempts?: number;
}

type EventHandler = (data: unknown) => void;

class WebSocketService {
  private socket: Socket | null = null;
  private url: string;
  private config: WebSocketConfig;
  private listeners: Map<string, Set<EventHandler>> = new Map();
  private isConnected: boolean = false;

  constructor(config: WebSocketConfig) {
    this.url = config.url;
    this.config = {
      autoConnect: true,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      ...config,
    };
  }

  // ============================================================================
  // CONNECTION MANAGEMENT
  // ============================================================================

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.socket = io(this.url, {
          reconnection: this.config.reconnection,
          reconnectionDelay: this.config.reconnectionDelay,
          reconnectionDelayMax: this.config.reconnectionDelayMax,
          reconnectionAttempts: this.config.reconnectionAttempts,
        });

        this.socket.on('connect', () => {
          this.isConnected = true;
          console.log('WebSocket connected');
          this.emit('connection', { connected: true });
          resolve();
        });

        this.socket.on('disconnect', () => {
          this.isConnected = false;
          console.log('WebSocket disconnected');
          this.emit('connection', { connected: false });
        });

        this.socket.on('error', (error) => {
          console.error('WebSocket error:', error);
          this.emit('error', { error });
          reject(error);
        });

        // Listen for incoming real-time messages
        this.socket.on('message', (message: RealtimeMessage) => {
          this.emit('message', message);
        });

        // Listen for task updates
        this.socket.on('task-update', (data) => {
          this.emit('task-update', data);
        });

        // Listen for metrics updates
        this.socket.on('metrics', (data) => {
          this.emit('metrics', data);
        });

        // Listen for agent status updates
        this.socket.on('agent-status', (data) => {
          this.emit('agent-status', data);
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  isSocketConnected(): boolean {
    return this.isConnected;
  }

  // ============================================================================
  // SUBSCRIPTIONS
  // ============================================================================

  subscribe(event: string, handler: EventHandler): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(handler);

    // Return unsubscribe function
    return () => {
      const handlers = this.listeners.get(event);
      if (handlers) {
        handlers.delete(handler);
      }
    };
  }

  subscribeToTask(taskId: string, handler: EventHandler): () => void {
    return this.subscribe(`task:${taskId}`, handler);
  }

  subscribeToAgent(agentType: string, handler: EventHandler): () => void {
    return this.subscribe(`agent:${agentType}`, handler);
  }

  subscribeToMetrics(handler: EventHandler): () => void {
    return this.subscribe('metrics', handler);
  }

  // ============================================================================
  // EMIT
  // ============================================================================

  private emit(event: string, data: unknown): void {
    const handlers = this.listeners.get(event);
    if (handlers) {
      handlers.forEach((handler) => {
        try {
          handler(data);
        } catch (error) {
          console.error(`Error in event handler for ${event}:`, error);
        }
      });
    }
  }

  emitToServer(event: string, data: unknown): void {
    if (this.socket && this.isConnected) {
      this.socket.emit(event, data);
    } else {
      console.warn('WebSocket not connected, cannot emit:', event);
    }
  }

  // ============================================================================
  // TASK OPERATIONS
  // ============================================================================

  startTaskStream(taskId: string): void {
    this.emitToServer('subscribe-task', { taskId });
  }

  stopTaskStream(taskId: string): void {
    this.emitToServer('unsubscribe-task', { taskId });
  }

  // ============================================================================
  // AGENT OPERATIONS
  // ============================================================================

  startAgentMonitoring(agentType: string): void {
    this.emitToServer('subscribe-agent', { agentType });
  }

  stopAgentMonitoring(agentType: string): void {
    this.emitToServer('unsubscribe-agent', { agentType });
  }

  // ============================================================================
  // METRICS
  // ============================================================================

  startMetricsStream(): void {
    this.emitToServer('subscribe-metrics', {});
  }

  stopMetricsStream(): void {
    this.emitToServer('unsubscribe-metrics', {});
  }

  // ============================================================================
  // CLEANUP
  // ============================================================================

  cleanup(): void {
    this.listeners.clear();
    this.disconnect();
  }
}

// ============================================================================
// SINGLETON INSTANCE
// ============================================================================

let webSocketService: WebSocketService | null = null;

export function initializeWebSocketService(config: WebSocketConfig): WebSocketService {
  if (!webSocketService) {
    webSocketService = new WebSocketService(config);
  }
  return webSocketService;
}

export function getWebSocketService(): WebSocketService {
  if (!webSocketService) {
    const config: WebSocketConfig = {
      url: 'http://localhost:18000',
      autoConnect: true,
    };
    return initializeWebSocketService(config);
  }
  return webSocketService;
}

export default WebSocketService;
