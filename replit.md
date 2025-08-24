# Church Management System

## Overview

This is a comprehensive church management system built as a full-stack web application. The system provides both a public-facing website for the church community and a private administrative dashboard for managing members, events, finances, and content. It includes integrated payment processing through Stripe for event ticketing and features a role-based access control system to manage different levels of user permissions.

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
- **Users**: Core user management with role-based permissions (admin, financial, leader, media, member)
- **Groups**: Church groups and cells management
- **Events**: Event scheduling with payment integration capabilities
- **Transactions**: Financial tracking for church operations
- **Media Items**: Digital asset management for photos, videos, and documents
- **Teachings**: Educational content and materials management
- **Event Registrations**: Ticket sales and event attendance tracking

### Authentication & Authorization
- **Provider**: Replit Auth with OpenID Connect
- **Session Management**: PostgreSQL-backed sessions with connect-pg-simple
- **Role-Based Access**: Five-tier permission system (admin, financial, leader, media, member)
- **Security**: HTTP-only cookies, CSRF protection, and secure session handling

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