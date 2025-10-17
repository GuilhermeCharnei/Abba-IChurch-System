# Church Management System

## Overview

This is a comprehensive church management system built as a full-stack web application. The system provides both a public-facing website for the church community and a private administrative dashboard for managing members, events, finances, and content. It includes integrated payment processing through Stripe for event ticketing and features a granular role-based access control system with content approval workflows. Authentication migrated from Replit Auth to local email/password system for easier testing.

## Recent Changes (October 2025)

### Permission System Overhaul
- Implemented comprehensive role-based permission system with 7 distinct roles
- Added two new roles: Secretary (Secretário) and Youth (Jovens Abba)
- Created permission middleware for fine-grained access control
- Built admin interface for user management and role assignment

### Content Approval Workflow
- Added approval status system (pending, approved, rejected) for events, media, news, and announcements
- Youth-created content requires approval from Media team before going public
- Approval metadata tracking (approvedBy, approvedAt timestamps)

### Authentication Migration
- Migrated from Replit Auth to local passport-local authentication
- Implemented secure password hashing using scrypt with random salt
- Created dedicated login page at `/academyabba` route
- Test credentials: guilherme.charnei@gmail.com / admin123

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless connection
- **Authentication**: Replit Auth integration with session-based authentication
- **File Storage**: Google Cloud Storage integration with custom ACL system

### Database Design
The system uses a PostgreSQL database with the following key entities:
- **Users**: Core user management with role-based permissions (admin, financial, secretary, leader, media, youth, member)
- **Groups**: Church groups and cells management
- **Events**: Event scheduling with payment integration and approval workflow
- **Transactions**: Financial tracking for church operations
- **Media Items**: Digital asset management for photos, videos, and documents with approval workflow
- **Teachings**: Educational content and materials management
- **Event Registrations**: Ticket sales and event attendance tracking
- **News & Announcements**: Content management with approval system

### Authentication & Authorization
- **Provider**: Local authentication with passport-local strategy (migrated from Replit Auth for easier testing)
- **Session Management**: PostgreSQL-backed sessions with connect-pg-simple
- **Password Security**: Scrypt hashing with random salt
- **Role-Based Access**: Seven-tier permission system with granular controls:
  - **Admin**: Full system access and configuration management
  - **Financial**: Access to finances, seminary reports, and event ticket analytics
  - **Secretary**: Member management, overview, seminary, and teaching materials
  - **Media (Mídia Abba)**: Event creation, ticketing, news, announcements, and media (can approve youth content)
  - **Youth (Jovens Abba)**: Event creation, ticketing, news, announcements, and media (requires approval from Media team)
  - **Leader**: Member and group management, seminary, teachings
  - **Member**: Basic access
- **Content Approval Workflow**: Content created by Youth role requires approval from Media role before appearing publicly
- **Security**: HTTP-only cookies, password hashing, secure session handling, permission-based route protection

### Payment Processing
- **Provider**: Stripe integration for event ticketing
- **Features**: Payment intent creation, webhook handling, and customer management
- **Digital Tickets**: QR code generation for event check-ins

### File Management
- **Storage**: Google Cloud Storage with Replit sidecar integration
- **Access Control**: Custom ACL system for object-level permissions
- **Upload Handling**: Uppy.js integration for file uploads with progress tracking

## External Dependencies

### Core Infrastructure
- **Database**: Neon PostgreSQL serverless database
- **Authentication**: Replit Auth service
- **File Storage**: Google Cloud Storage
- **Email Service**: SendGrid for transactional emails

### Payment Services
- **Stripe**: Payment processing, customer management, and subscription handling
- **Stripe Elements**: React components for secure payment forms

### Development Tools
- **Vite**: Frontend build tool with HMR support
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Backend bundling for production deployment
- **Drizzle Kit**: Database migrations and schema management

### UI & UX Libraries
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Uppy**: File upload handling with dashboard UI

### Monitoring & Development
- **Replit Cartographer**: Development-time debugging and monitoring
- **Runtime Error Overlay**: Enhanced error reporting in development