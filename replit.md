# AI Chatbot - Powered by Claude

## Overview

This is a full-stack AI chatbot application that provides conversational AI capabilities powered by Anthropic's Claude API. The application features a modern chat interface with real-time messaging, feedback collection, and theme customization. Built with React on the frontend and Express on the backend, it follows a monorepo structure with shared type definitions.

The application emphasizes a clean, conversation-first design with support for both light and dark themes. It uses in-memory storage for conversation persistence during runtime and integrates with Claude Sonnet 4 as the default AI model.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, configured for optimal React performance
- **Wouter** for lightweight client-side routing (single route application)

**UI Component System:**
- **shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- Design system inspired by Linear and Material Design principles
- Custom color palette supporting both light and dark modes with HSL color values
- Typography using Inter font family for primary text and JetBrains Mono for code snippets

**State Management:**
- **TanStack Query (React Query)** for server state management and API communication
- Local component state using React hooks for UI interactions
- Custom theme provider with localStorage persistence for theme preference

**Key Design Decisions:**
- Chose utility-first CSS approach for rapid UI development and consistency
- Implemented conversation-first design to minimize visual distractions
- Selected Radix UI primitives for accessibility and customization flexibility
- Uses a single-page application pattern with all chat functionality on the root route

### Backend Architecture

**Server Framework:**
- **Express.js** with TypeScript for type-safe backend development
- ESM module system for modern JavaScript standards
- Custom middleware for request logging and error handling

**API Design:**
- RESTful endpoints under `/api` namespace
- POST `/api/chat` - Handles message sending and AI response generation
- POST `/api/feedback` - Collects user feedback on AI responses
- JSON-based request/response format with Zod schema validation

**Storage Strategy:**
- **In-memory storage** using Map data structure for conversation persistence
- Singleton storage instance (`MemStorage` class) shared across requests
- Single active conversation per session with automatic conversation creation
- Message history maintained in memory during server runtime

**Rationale for In-Memory Storage:**
- Simplifies initial development and deployment
- Eliminates database setup overhead for prototype/demo purposes
- Suitable for single-user or low-traffic scenarios
- Easy migration path to persistent database later

### External Dependencies

**AI/ML Services:**
- **Anthropic Claude API** - Primary AI conversation provider
  - Default model: `claude-sonnet-4-20250514`
  - Configured for 2048 max tokens per response
  - Requires `ANTHROPIC_API_KEY` environment variable

**Database & ORM:**
- **Drizzle ORM** configured for PostgreSQL dialect
- **@neondatabase/serverless** as the PostgreSQL driver
- Database schema defined in `shared/schema.ts`
- Migration files managed in `./migrations` directory
- Requires `DATABASE_URL` environment variable when using database features
- Note: Currently using in-memory storage; database integration available but not active

**UI Component Libraries:**
- **Radix UI** - Comprehensive set of unstyled, accessible component primitives
- **Lucide React** - Icon library for consistent iconography
- **cmdk** - Command menu component for potential future features
- **date-fns** - Date manipulation and formatting utilities

**Development Tools:**
- **Replit-specific plugins** for development environment integration
- Runtime error overlay for improved debugging experience
- Cartographer and dev banner plugins (development only)

**Validation & Type Safety:**
- **Zod** for runtime schema validation on API endpoints
- **drizzle-zod** for automatic Zod schema generation from database schemas
- Shared type definitions between client and server via `@shared` path alias

**Session Management:**
- **connect-pg-simple** configured for PostgreSQL-backed session storage (available but not currently active)
- Express sessions ready for implementation when authentication is needed

### Configuration & Build

**TypeScript Configuration:**
- Shared tsconfig across client, server, and shared code
- Path aliases: `@/` for client code, `@shared/` for shared types
- ESNext module resolution with bundler strategy

**Build Process:**
- Client: Vite builds to `dist/public`
- Server: esbuild bundles to `dist/index.js` with external packages
- Development mode uses tsx for TypeScript execution
- Production mode runs compiled JavaScript bundle