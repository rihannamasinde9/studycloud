# Study Cloud

## Overview

Study Cloud is a personal study companion web application that gamifies the learning experience. It helps students track study sessions, earn points through dedicated study time, maintain streaks, and redeem rewards. The application features a glassmorphic purple-themed UI with motivational elements inspired by productivity apps like Notion and gamification platforms like Duolingo.

Built as a full-stack TypeScript application, Study Cloud uses React for the frontend, Express for the backend, and local storage for data persistence. The app is designed to be personal and non-competitive, focusing on individual achievement and motivation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture with all routes handled by the Dashboard component

**UI Component Library**
- Radix UI primitives for accessible, unstyled component foundations
- shadcn/ui component system (New York style variant) for pre-built, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for component variant management

**State Management**
- TanStack Query (React Query) for server state management and caching
- Local component state using React hooks
- LocalStorage for persistent user settings and application data

**Design System**
- Glassmorphic aesthetic with frosted glass effects, blur, and semi-transparent cards
- Purple gradient color scheme (primary: #6366f1, secondary: #a855f7, accent: #ec4899)
- Poppins font family throughout the application
- Custom CSS variables for theme colors and elevations
- Responsive design with mobile-first approach

**Key Features**
- Onboarding flow for first-time users to set streak goals and select subjects
- Study timer with Pomodoro-style session and break intervals
- Points wallet with calendar view showing study history
- Rewards store for redeeming earned points
- Rank/badge system based on streak milestones
- Subject and reward customization
- Confetti animations for achievements

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Node.js runtime with ES modules
- TypeScript for type safety across the stack

**Data Storage**
- In-memory storage using a Map-based implementation (MemStorage class)
- LocalStorage on the client side for persistent user data
- Interface-based storage abstraction (IStorage) allowing for future database implementations
- No database currently provisioned, but Drizzle ORM configured for PostgreSQL migration

**API Design**
- RESTful API endpoints prefixed with `/api`
- JSON request/response format
- Request logging middleware for debugging
- Currently minimal backend functionality as data persists client-side

**Development Features**
- Custom request logging with duration tracking
- Vite middleware integration for seamless dev experience
- Hot module replacement in development
- SSR template rendering for initial HTML delivery

### Data Models

**Core Entities** (defined in shared/schema.ts using Zod)
- **Subject**: Study subjects with icons and custom/default flags
- **Reward**: Redeemable rewards with cost, duration, and redemption tracking
- **StudySession**: Individual study sessions with subject, duration, points, and date
- **Rank**: Achievement levels based on streak days with visual branding
- **UserSettings**: Comprehensive user state including onboarding status, points, streaks, sessions, and preferences

**Data Flow**
- User settings loaded from LocalStorage on mount
- Settings synchronized to LocalStorage on every state change
- All CRUD operations happen client-side through the storage utility
- No server-side persistence currently implemented

### External Dependencies

**UI & Components**
- Radix UI ecosystem (@radix-ui/*) - Accessible component primitives for dialogs, dropdowns, tooltips, etc.
- Lucide React - Icon library for consistent iconography
- Embla Carousel - Touch-friendly carousel component
- CMDK - Command palette/search interface
- Vaul - Drawer component for mobile interfaces

**Forms & Validation**
- React Hook Form - Form state management
- Zod - Schema validation and TypeScript type inference
- @hookform/resolvers - Integration between React Hook Form and Zod

**Utilities**
- date-fns - Date manipulation and formatting
- clsx & tailwind-merge - Conditional className utilities
- nanoid - Unique ID generation
- class-variance-authority - Component variant styling

**Backend (Configured but Minimal Usage)**
- Drizzle ORM - TypeScript ORM for PostgreSQL (configured but not actively used)
- @neondatabase/serverless - Neon database driver
- connect-pg-simple - PostgreSQL session store (included but sessions not implemented)

**Development Tools**
- @replit/vite-plugin-* - Replit-specific development enhancements
- TypeScript - Type checking and compilation
- ESBuild - Production bundling for server code
- PostCSS & Autoprefixer - CSS processing

**Note on Database**
The application is currently configured for PostgreSQL via Drizzle ORM (see drizzle.config.ts), but no database is actively used. All data persists in the browser's LocalStorage. The storage interface is designed to easily swap the in-memory implementation for a database-backed one in the future.