# Frontend Development Guide

## Overview

This is a next.js 14+ frontend application for the Agentic Framework. The frontend provides a comprehensive interface for managing, monitoring, and interacting with a multi-agent AI orchestration system.

## Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
# Navigate to http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## Project Architecture

### Directory Structure

```
src/
├── app/                    # Next.js 13+ App Router
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home/Dashboard page
│   ├── tasks/page.tsx     # Tasks page
│   ├── services/page.tsx  # Services page
│   ├── monitor/page.tsx   # Monitoring page
│   ├── explorer/page.tsx  # API Explorer
│   └── settings/page.tsx  # Settings page
│
├── components/            # Reusable React components
│   ├── Header.tsx         # Top navigation bar
│   ├── Sidebar.tsx        # Left navigation menu
│   ├── Notification.tsx   # Toast notifications
│   └── Common/            # Common UI components
│       ├── Card.tsx       # Card container
│       ├── Badge.tsx      # Status badges
│       ├── Button.tsx     # Button component
│       └── Loading.tsx    # Loading spinners
│
├── pages/                 # Feature page components
│   ├── Dashboard.tsx      # Dashboard overview
│   ├── Tasks.tsx          # Task management
│   ├── Services.tsx       # Service browser
│   ├── Monitoring.tsx     # Metrics dashboard
│   └── Explorer.tsx       # API endpoint explorer
│
├── services/              # API client services
│   ├── api.ts            # Orchestrator API client
│   └── websocket.ts      # WebSocket client
│
├── hooks/                 # Custom React hooks
│   └── index.ts          # useTasks, useAgentStatus, etc.
│
├── stores/               # State management (Zustand)
│   └── appStore.ts      # Global app state
│
├── types/               # TypeScript type definitions
│   └── index.ts        # All type definitions
│
├── layouts/             # Layout containers
│   └── MainLayout.tsx   # Main page layout
│
├── utils/              # Utility functions
│   └── helpers.ts      # Common helpers
│
├── constants/          # Application constants
│   └── index.ts       # Constants and config
│
└── globals.css        # Global Tailwind CSS
```

## Key Concepts

### Services

The application uses two main service clients:

#### API Service (`services/api.ts`)
- Handles REST API communication with orchestrator (port 18000)
- Manages authentication (JWT tokens, API keys)
- Includes error handling and request interceptors
- Methods for tasks, agents, health checks

```typescript
const api = getApiService();

// Create task
const task = await api.createTask({
  title: 'My Task',
  description: 'Task description',
  priority: 'high',
});

// Get agent status
const agents = await api.getAgentsStatus();

// Check system health
const health = await api.getSystemHealth();
```

#### WebSocket Service (`services/websocket.ts`)
- Handles real-time updates via Socket.IO
- Subscribes to task updates, metrics, agent status
- Event-driven architecture for live features

```typescript
const ws = getWebSocketService();

// Subscribe to task updates
const unsubscribe = ws.subscribeToTask(taskId, (data) => {
  console.log('Task updated:', data);
});

// Subscribe to metrics
ws.subscribeToMetrics((metrics) => {
  console.log('New metrics:', metrics);
});
```

### State Management

Using Zustand for global app state:

```typescript
import { useAppStore } from '@/stores/appStore';

const MyComponent = () => {
  const { tasks, agents, showNotification, toggleDarkMode } = useAppStore();

  // Use state and actions
  showNotification('Success!', 'success');
  toggleDarkMode();
};
```

State includes:
- Authentication (tokens, keys)
- Tasks (list, selected, loading)
- Agents (list, loading)
- UI state (sidebar, dark mode)
- Notifications

### Custom Hooks

Reusable hooks for common operations:

```typescript
// Fetch tasks with pagination
const { tasks, tasksLoading, error } = useTasks(1, 20);

// Create task
const { createTask, loading } = useCreateTask();
await createTask('Title', 'Description', 'high');

// Get agent status (auto-refresh every 30s)
const { agents, agentsLoading } = useAgentStatus();

// System health monitoring
const { systemHealth } = useSystemHealth();

// Real-time task updates
const { taskData, events } = useTaskRealtime(taskId);

// WebSocket connection status
const { connected } = useWebSocket();
```

## Component Guidelines

### Creating a New Component

```typescript
// components/MyComponent.tsx
'use client'; // If using hooks/state

import React from 'react';
import { Card, CardHeader, CardBody } from '@/components/Common/Card';
import { Button } from '@/components/Common/Button';
import { StatusBadge } from '@/components/Common/Badge';

interface MyComponentProps {
  title: string;
  onClick?: () => void;
}

export default function MyComponent({ title, onClick }: MyComponentProps) {
  return (
    <Card>
      <CardHeader title={title} />
      <CardBody>
        <p>Component content</p>
      </CardBody>
      <Button onClick={onClick}>Action</Button>
    </Card>
  );
}
```

### Styling Best Practices

- Use Tailwind CSS utility classes
- Support dark mode with `dark:` prefix
- Mobile-first responsive design
- Consistent spacing and colors

```typescript
<div className="px-4 py-2 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  Content
</div>
```

## API Integration

### REST Endpoints

The frontend connects to these agent services:

| Agent | Port | Role |
|-------|------|------|
| Orchestrator | 18000 | Main API, task management |
| Reasoning | 18001 | Logical reasoning |
| Execution | 18002 | Task execution |
| Tool | 18003 | Tool/API access |
| Knowledge | 18004 | Knowledge base |
| Memory | 18005 | Memory management |
| Communication | 18006 | Inter-agent communication |
| Security | 18007 | Authentication |
| MCP | 18008 | Protocol integration |

### Making API Calls

```typescript
const api = getApiService();

// RESTful calls
const tasks = await api.listTasks(1, 20);
const task = await api.getTask(taskId);
const newTask = await api.createTask(request);
const updated = await api.updateTask(taskId, changes);
await api.deleteTask(taskId);

// Direct agent calls
const result = await api.callAgent(
  'reasoning',
  '/analyze',
  'POST',
  { input: 'data' }
);
```

### Error Handling

```typescript
try {
  const task = await api.createTask(request);
} catch (error) {
  const message = api.getErrorMessage(error);
  showNotification(message, 'error');
}
```

## Real-time Features

### WebSocket Setup

The WebSocket service automatically connects when needed:

```typescript
const { connected } = useWebSocket(); // Auto-connects

if (connected) {
  console.log('Connected to real-time updates');
}
```

### Real-time Task Updates

```typescript
const { taskData, events } = useTaskRealtime(taskId);

// taskData - Current task state
// events - Stream of updates [{ type: 'progress', ...}, ...]
```

### Real-time Metrics

```typescript
const { metrics } = useMetricsRealtime();

// Receives metric updates every 10 seconds
console.log(metrics.cpu, metrics.memory, metrics.disk);
```

## Authentication

### Token Management

The API service handles token lifecycle automatically:

```typescript
const api = getApiService();

// Authenticate with API key
const token = await api.authenticateWithApiKey(apiKey);

// Token is automatically stored and used
// Auth state managed in store
const { authToken, isAuthenticated } = useAppStore();

// Clear auth when needed
api.clearAuth();
useAppStore().clearAuth();
```

## Testing API Locally

Use the API Explorer page (`/explorer`) to test endpoints interactively:

1. Select a service from the left sidebar
2. Choose an endpoint
3. Enter request body (JSON)
4. Click "Send Request"
5. View response

## Performance Optimization

### Code Splitting

Next.js automatically code-splits at page boundaries:

```typescript
// Automatic per-route splitting
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/Heavy'));
```

### Image Optimization

Next.js Image component is configured in `next.config.js`:

```typescript
import Image from 'next/image';

<Image 
  src="/image.png" 
  alt="desc" 
  width={300} 
  height={200}
/>
```

### Memoization

Use React memoization for expensive components:

```typescript
import { memo } from 'react';

const MemoizedComponent = memo(function Component(props) {
  // Component only re-renders if props change
  return <div>{props.data}</div>;
});
```

## Deployment

### Vercel (Recommended for Next.js)

1. Push code to GitHub
2. Connect repo to Vercel
3. Set environment variables
4. Deploy automatically

### Docker

```bash
# Build image
docker build -t agentic-frontend .

# Run container
docker run -p 3000:3000 agentic-frontend

# With environment variables
docker run -e NEXT_PUBLIC_API_URL=http://api:18000 agentic-frontend
```

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:18000
NEXT_PUBLIC_WS_URL=http://localhost:18000
```

For production, set in deployment platform:
- Vercel: Project Settings > Environment Variables
- Docker: Docker run `-e` flags or Docker Compose `.env`

## Troubleshooting

### Issue: "Cannot find module" errors

```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### Issue: TypeScript errors

```bash
# Run type checker
npm run type-check

# Check for specific file
npx tsc --noEmit src/pages/Dashboard.tsx
```

### Issue: WebSocket not connecting

1. Check orchestrator service running: `docker ps | grep 18000`
2. Verify network connectivity
3. Check browser console for errors
4. Ensure Socket.IO is enabled on backend

### Issue: API calls returning 401

1. Check authentication in Settings page
2. Verify API key/token not expired
3. Check NEXT_PUBLIC_API_URL environment variable
4. Look at browser Network tab for request headers

## Code Quality

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Format Code

```bash
npm run format
```

## Contributing

### Code Style

- Use TypeScript for new files
- Follow ESLint rules
- Use Prettier for formatting
- Add JSDoc comments for functions

```typescript
/**
 * Fetch tasks with pagination
 * @param page - Page number (1-indexed)
 * @param pageSize - Items per page
 * @returns Promise of paginated tasks
 */
export async function fetchTasks(
  page: number,
  pageSize: number
): Promise<PaginatedResponse<Task>> {
  // Implementation
}
```

### Component Patterns

- Use functional components with hooks
- Prefer composition over inheritance
- Keep components focused and testable
- Document props with TypeScript interfaces

### Branch Naming

- Feature: `feature/description`
- Bug fix: `fix/description`
- Chore: `chore/description`

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Socket.IO Documentation](https://socket.io/docs)

## Support

For questions and issues:
1. Check existing GitHub issues
2. Create detailed bug reports
3. Follow pull request guidelines
4. Include test cases for bugs

---

**Version**: 0.1.0
**Last Updated**: 2024
