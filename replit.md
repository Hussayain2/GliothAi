# AI Business Communication Platform

## Project Overview
An advanced AI-powered business communication and workflow management platform that streamlines productivity through intelligent form management and task optimization.

### Core Technologies
- TypeScript full-stack application
- React frontend with advanced form handling
- AI-driven template and form creation
- Intelligent form management system
- Responsive and interactive form components
- Multi-channel communication support
- PostgreSQL database integration
- Express.js backend with session management
- Drizzle ORM for database operations
- React Query for data fetching
- Wouter for routing
- Shadcn/ui components with Tailwind CSS

### Database Schema
- Users: Authentication and profile management
- Conversations: Multi-channel communication tracking
- Messages: Individual message storage
- Forms: Dynamic form management with templates
- Tasks: Task tracking and management

## Current Status
- **Database**: Fresh PostgreSQL database created and configured
- **Backend**: Express server with API routes and session management
- **Frontend**: React SPA with dark theme and sidebar navigation
- **Authentication**: User login/signup system implemented
- **Features**: AI assistant, conversations, forms, tasks, and settings pages

## Recent Changes
- 2025-01-11: Resolved database connection issue by switching to in-memory storage
- Fixed Neon database endpoint disabled error by using MemStorage instead of PgStorage
- Implemented automatic email conversation import functionality
- Added manual import button for existing email accounts in Settings
- Email accounts now automatically import conversations when first connected

## User Preferences
- None specified yet

## Architecture Notes
- Single-port deployment (port 5000) serving both API and frontend
- Session-based authentication with express-session
- Database initialization with table creation on startup
- Vite development server integration for hot reloading
- Responsive design with mobile, tablet, and desktop support