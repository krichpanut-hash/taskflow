# TaskFlow - Liquid Glass Task Manager

## Overview

TaskFlow is a modern task management application featuring a distinctive liquid glass design aesthetic. The app combines glass morphism visual effects with functional task management capabilities, supporting task organization through groups, priority levels, and due dates. Built with a full-stack TypeScript architecture, it provides a fluid, translucent user experience inspired by contemporary productivity applications and iOS interface design patterns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with custom liquid glass theming
- **Styling**: Tailwind CSS with custom glass morphism design system featuring translucent backgrounds, backdrop blur effects, and fluid animations
- **Design System**: Comprehensive liquid glass theme with dark mode support, custom color palette (cyan accents on dark slate), and spacing primitives

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **API Design**: RESTful API endpoints for tasks and groups with standardized JSON responses
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Error Handling**: Centralized error middleware with consistent error response format
- **Development**: Hot module replacement with Vite middleware integration

### Data Storage Solutions
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Database**: Configured for Neon Database (serverless PostgreSQL)
- **Schema**: Well-defined relational schema with users, groups, and tasks tables
- **Migrations**: Drizzle Kit for database schema management and migrations
- **Development Storage**: In-memory storage implementation with demo data for rapid prototyping

### Component Architecture
- **UI Components**: Modular component library with consistent glass morphism styling
- **Form Management**: React Hook Form with Zod resolvers for type-safe form validation
- **Layout System**: Sidebar-based navigation with collapsible panels and responsive design
- **Task Management**: Hierarchical task organization with group categorization and filtering capabilities

### Development Workflow
- **Build System**: Vite for frontend bundling with esbuild for backend compilation
- **Type Safety**: Shared TypeScript schemas between frontend and backend
- **Development Server**: Integrated development environment with automatic reloading
- **Asset Management**: Path aliases for clean imports and organized file structure

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **Backend Framework**: Express.js with TypeScript support (tsx)
- **State Management**: TanStack React Query for server state synchronization

### UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Styling Framework**: Tailwind CSS with PostCSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Animations**: Class Variance Authority (CVA) for component variant management

### Database and Validation
- **Database Driver**: Neon Database serverless driver for PostgreSQL
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Validation**: Zod for schema validation and type inference
- **Session Management**: Connect-pg-simple for PostgreSQL session storage

### Development Tools
- **Build Tools**: Vite, esbuild, TypeScript compiler
- **Development Environment**: Replit-specific plugins for error overlay and debugging
- **Date Handling**: date-fns for date manipulation and formatting
- **Utilities**: clsx and tailwind-merge for conditional styling