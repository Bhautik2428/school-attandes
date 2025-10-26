# AttendEase - Student Attendance Management System

## Overview

AttendEase is a modern student attendance management application designed for educational institutions. It provides an intuitive dashboard for tracking, managing, and analyzing student attendance records. The application enables educators to efficiently mark attendance, manage student records, view attendance statistics, and generate reports across different grades and classes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (lightweight routing library)
- **State Management:** TanStack Query (React Query) for server state management
- **UI Framework:** Shadcn/ui components built on Radix UI primitives
- **Styling:** Tailwind CSS with custom design system
- **Build Tool:** Vite

**Design Philosophy:**
The application follows a Material Design-inspired dashboard system, drawing inspiration from modern productivity tools like Linear, Notion, and Google Classroom. The design prioritizes:
- Data-intensive workflows with efficient information hierarchy
- Scannability and clear visual organization
- Responsive layouts (desktop-first with mobile optimization)
- Consistent spacing using Tailwind's scale (2, 4, 6, 8, 12, 16 units)

**Component Architecture:**
- Modular UI components from Shadcn/ui providing consistent design patterns
- Layout components: Sidebar navigation, responsive header with theme toggle
- Feature-specific components: StatCard for dashboard metrics, attendance forms
- Typography: Inter font family with systematic sizing (text-xs to text-4xl)

**Page Structure:**
- Dashboard: Overview with attendance statistics and recent student activity
- Students: Student management with search, filtering, and CRUD operations
- Attendance: Bulk attendance marking interface with date and class selection
- Reports: Attendance reporting with date range and grade filtering

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with Express.js
- **Language:** TypeScript with ES Modules
- **ORM:** Drizzle ORM for type-safe database queries
- **Database:** PostgreSQL (via Neon serverless driver)
- **Session Storage:** connect-pg-simple for PostgreSQL-backed sessions

**API Design:**
RESTful API endpoints following resource-based conventions:
- `/api/students` - Student CRUD operations
- `/api/students/recent` - Recent students with attendance data
- `/api/attendance` - Attendance record operations
- `/api/attendance/bulk` - Bulk attendance creation
- `/api/stats` - Dashboard statistics

**Data Layer Pattern:**
- Storage abstraction interface (`IStorage`) allowing multiple implementations
- In-memory storage implementation (`MemStorage`) for development/testing
- Designed for easy swapping to database-backed storage
- Type-safe data operations using Zod schemas for validation

**Request Flow:**
1. Request logging middleware captures API calls with timing
2. JSON body parsing with raw body preservation
3. Route handlers validate input with Zod schemas
4. Storage layer executes business logic
5. Structured error responses (400, 409, 500) with descriptive messages

### Data Storage Solutions

**Database Schema:**
- **students table:** Student records with unique student IDs, names, grades, and classes
- **attendance_records table:** Daily attendance tracking with status (present/absent/late)
- Primary keys use varchar UUIDs for distributed scalability
- Foreign key relationship between attendance records and students via studentId

**Schema Validation:**
Drizzle-Zod integration provides:
- Runtime validation of insert operations
- Type inference for TypeScript safety
- Automatic schema-to-validator conversion

**Data Models:**
- `Student`: Core student entity
- `AttendanceRecord`: Individual attendance entry
- `AttendanceStats`: Aggregated statistics interface
- `StudentWithAttendance`: Enriched student with attendance metrics

### Authentication and Authorization

**Current State:**
No authentication system is currently implemented. The application operates without user login or access control.

**Design Consideration:**
Session infrastructure is configured (connect-pg-simple) suggesting future authentication implementation is planned. The session store uses PostgreSQL for persistence.

## External Dependencies

### Third-Party UI Libraries
- **Radix UI:** Comprehensive set of unstyled, accessible component primitives (20+ components including Dialog, Dropdown, Popover, Select, Tabs, Toast, etc.)
- **Lucide React:** Icon library for consistent iconography
- **class-variance-authority:** Type-safe component variant generation
- **cmdk:** Command menu component (likely for search/navigation)
- **embla-carousel-react:** Carousel/slider component
- **react-day-picker:** Calendar/date picker component
- **vaul:** Drawer component library

### Database and ORM
- **@neondatabase/serverless:** Neon's serverless PostgreSQL driver
- **Drizzle ORM:** Type-safe ORM with PostgreSQL dialect
- **drizzle-zod:** Schema validation integration
- **connect-pg-simple:** PostgreSQL session store for Express

### Data Management
- **TanStack Query (React Query):** Server state synchronization, caching, and data fetching
- **React Hook Form:** Form state management and validation
- **@hookform/resolvers:** Validation resolver (Zod integration)
- **Zod:** Schema validation library
- **date-fns:** Date manipulation and formatting

### Development Tools
- **Vite:** Build tool and development server with HMR
- **@vitejs/plugin-react:** React plugin for Vite
- **Replit-specific plugins:** Development banner, cartographer, runtime error modal
- **TypeScript:** Type checking and compilation
- **Tailwind CSS:** Utility-first styling with PostCSS
- **ESBuild:** Server-side bundling for production

### Google Fonts
- **Inter:** Primary typeface loaded via Google Fonts CDN for all text content