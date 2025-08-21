# Overview

The Imagination Engine is a web application that transforms children's drawings into interactive, magical stories using AI. Users can upload their artwork, which gets processed to generate personalized narratives with clickable interactive elements, animations, and sounds. The application features a whimsical, child-friendly design with magical themes and smooth animations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React and TypeScript using Vite as the build tool. It follows a modern component-based architecture with:

- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: Radix UI components with Tailwind CSS for styling
- **Component Library**: Shadcn/ui components providing a consistent design system
- **Custom Theming**: CSS variables for colors with magical theme (purple, orange, mint green)
- **Responsive Design**: Mobile-first approach with breakpoint-aware components

## Backend Architecture
The backend follows a REST API pattern built with Express.js:

- **Server Framework**: Express.js with TypeScript
- **File Handling**: Multer middleware for image upload processing
- **Development Setup**: Vite integration for hot module replacement in development
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Logging**: Custom request logging with duration tracking

## Data Storage Solutions
The application uses a flexible storage abstraction:

- **Storage Interface**: `IStorage` interface defining operations for users and stories
- **Current Implementation**: In-memory storage (`MemStorage`) for development
- **Database Schema**: Drizzle ORM configured for PostgreSQL with defined schemas for users and stories
- **Data Models**: TypeScript types for User, Story, and InteractiveElement entities
- **Migration Support**: Drizzle-kit for database migrations

## Authentication and Authorization
Basic user management structure is defined but not fully implemented:

- **User Model**: Username/password based authentication schema
- **Session Management**: Prepared for session-based authentication
- **Storage Methods**: User creation and retrieval methods defined

## Interactive Features
The core feature set focuses on story interactivity:

- **Story Processing**: Mock AI processing pipeline that simulates story generation
- **Interactive Elements**: Clickable elements with animations and sound effects
- **File Processing**: Image upload with base64 conversion and storage
- **Real-time Updates**: Polling mechanism to track story processing status

## Development Tooling
- **TypeScript**: Full type safety across frontend and backend
- **ESLint/Prettier**: Code quality and formatting (implied by modern setup)
- **Path Mapping**: Absolute imports using `@/` aliases
- **Build Process**: Separate build processes for client and server
- **Asset Handling**: Static asset serving and processing

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection (Neon serverless)
- **drizzle-orm**: Type-safe database ORM with PostgreSQL dialect
- **express**: Node.js web application framework
- **react**: Frontend UI library
- **vite**: Build tool and development server

## UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant styling
- **clsx**: Conditional className utility

## State Management and Data Fetching
- **@tanstack/react-query**: Powerful data synchronization for React
- **wouter**: Minimalist routing for React applications

## File Handling and Forms
- **multer**: Node.js middleware for handling multipart/form-data
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation schema resolvers

## Development and Build Tools
- **tsx**: TypeScript execution engine for Node.js
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling

## Utilities and Helpers
- **zod**: TypeScript-first schema validation
- **date-fns**: Modern JavaScript date utility library
- **nanoid**: Secure URL-friendly unique string ID generator
- **cmdk**: Command palette component