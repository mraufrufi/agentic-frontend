# Agentic Framework Frontend

A comprehensive Next.js + React frontend for the Agentic Framework - a multi-agent AI orchestration system.

## Features

- **Dashboard**: Real-time system overview with agent status and health metrics
- **Task Management**: Create, track, and manage workflow tasks
- **Services Explorer**: Monitor all AI agent services and their performance metrics
- **Real-time Monitoring**: Live system metrics with charts and analytics
- **API Explorer**: Interactive API endpoint testing tool
- **Authentication**: Secure JWT-based authentication with API key support
- **Real-time Updates**: WebSocket support for live task and metrics streaming
- **Dark Mode**: Full dark mode support with theme toggle
- **Responsive Design**: Mobile-first approach with responsive layout

## Technology Stack

- **Framework**: Next.js 14+ with React 18+
- **Language**: TypeScript 5.3+
- **Styling**: Tailwind CSS 3.3+
- **UI Components**: Heroicons for icons
- **State Management**: Zustand 4.4+
- **Data Visualization**: Recharts 2.10+
- **HTTP Client**: Axios 1.6+
- **Real-time**: Socket.IO 4.7+
- **Date Handling**: date-fns 2.30+
- **Utilities**: clsx for conditional CSS classes

## Project Structure

```
src/
├── app/                    # Next.js 13+ app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Dashboard page
│   ├── tasks/page.tsx     # Tasks page
│   ├── services/page.tsx  # Services page
│   ├── monitor/page.tsx   # Monitoring page
│   ├── explorer/page.tsx  # API Explorer page
│   └── settings/page.tsx  # Settings page
├── components/            # React components
│   ├── Header.tsx         # Top navigation
│   ├── Sidebar.tsx        # Navigation sidebar
│   ├── Notification.tsx   # Toast notifications
│   └── Common/            # Reusable components
│       ├── Card.tsx       # Card container
│       ├── Badge.tsx      # Status badges
│       ├── Button.tsx     # Button component
│       └── Loading.tsx    # Loading states
├── pages/                 # Feature pages
│   ├── Dashboard.tsx      # Dashboard page
│   ├── Tasks.tsx          # Task management
│   ├── Services.tsx       # Service browser
│   ├── Monitoring.tsx     # Metrics monitoring
│   └── Explorer.tsx       # API explorer
├── services/              # API clients
│   ├── api.ts            # Orchestrator API client
│   └── websocket.ts      # WebSocket client
├── hooks/                 # Custom React hooks
│   └── index.ts          # All custom hooks
├── layouts/              # Layout components
│   └── MainLayout.tsx    # Main layout wrapper
├── stores/               # State management
│   └── appStore.ts      # Zustand store
├── types/               # TypeScript types
│   └── index.ts        # All type definitions
├── utils/              # Utility functions
├── constants/          # Application constants
├── globals.css        # Global styles

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Access to the Agentic Framework backend (ports 18000-18008)

### Installation

1. **Install dependencies**:
```bash
npm install
```

Or with yarn:
```bash
yarn install
```

2. **Set up environment variables** (optional):
Create a `.env.local` file:
```
NEXT_PUBLIC_API_URL=http://localhost:18000
NEXT_PUBLIC_WS_URL=http://localhost:18000
```

3. **Start development server**:
```bash
npm run dev
```

Or with yarn:
```bash
yarn dev
```

4. **Open browser**:
Navigate to `http://localhost:3000`

## Development

### Build for Production

```bash
npm run build
npm start
```

### Code Quality

```bash
# Run linter
npm run lint

# Type check
npm run type-check

# Format code
npm run format
```

## API Integration

The frontend communicates with the Agentic Framework backend through:

### REST API
- **Orchestrator**: Port 18000 - Main API endpoint
- **Individual Agents**: Ports 18001-18008 - Agent-specific endpoints

### WebSocket
- Real-time task updates
- Live metrics streaming
- Agent status changes

### Authentication

The API client automatically handles:
- JWT token management
- API key authentication
- Token refresh and expiration
- Authorization headers

## Key Components

### Dashboard
- System health overview
- Agent status indicators
- Infrastructure status
- Real-time metrics

### Task Management
- Create new tasks
- Filter by status and priority
- Monitor task execution
- View task results

### Services
- Browse all AI agents
- View service status
- Monitor performance metrics
- Agent health indicators

### Monitoring
- Real-time metrics charts
- Resource utilization graphs
- Error tracking
- Throughput monitoring

### API Explorer
- Interactive endpoint browser
- Request/response testing
- Service documentation
- Live API testing

## Hooks

### Data Fetching
- `useTasks()` - Fetch and manage tasks
- `useAgentStatus()` - Get agent status
- `useSystemHealth()` - Monitor system health

### Real-time
- `useTaskRealtime()` - Live task updates
- `useAgentRealtime()` - Live agent monitoring
- `useMetricsRealtime()` - Live metrics streaming
- `useWebSocket()` - WebSocket connection management

### Task Operations
- `useCreateTask()` - Create new tasks
- `useTaskStatus()` - Monitor task status

## State Management

Using Zustand for global state:
- Authentication (token, API key)
- Tasks (list, selected, loading)
- Agents (list, loading)
- System health
- UI state (sidebar, theme)
- Notifications

## Styling

- Tailwind CSS for utility-first styling
- Dark mode support via CSS classes
- Responsive design for mobile/tablet/desktop
- Consistent color scheme across components

## Environment Configuration

Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:18000
NEXT_PUBLIC_WS_URL=http://localhost:18000
NEXT_PUBLIC_APP_ENV=development
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### API Connection Issues
- Ensure backend services are running (ports 18000-18008)
- Check browser console for CORS errors
- Verify API credentials in settings

### WebSocket Connection
- Check that orchestrator service is running
- Verify WebSocket is enabled on backend
- Check browser console for connection logs

### Build Errors
- Clear `.next` directory: `rm -rf .next`
- Reinstall dependencies: `npm install`
- Check TypeScript errors: `npm run type-check`

## Performance

- Code splitting with Next.js dynamic imports
- Image optimization
- CSS minification
- Production builds optimized

## Security

- XSS protection with React sanitization
- CSRF token handling
- Secure JWT storage
- API key encryption support
- Content Security Policy headers

## Contributing

1. Create feature branch from `develop`
2. Follow TypeScript and ESLint rules
3. Write meaningful commit messages
4. Submit pull request with description

## License

MIT License - See LICENSE file

## Support

For issues and questions:
- GitHub Issues: [agentic-framework/issues](https://github.com/agentic-framework/issues)
- Documentation: [docs/README.md](../docs/README.md)

---

**Version**: 0.1.0
**Last Updated**: 2024
**Maintained by**: Agentic Framework Team
