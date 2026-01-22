# Storybless Clone

## Overview

A content management and storytelling platform that allows users to browse, read, and manage stories. The application features a React frontend with a Node.js/Express backend, using PostgreSQL for data persistence. Stories can include text content, images, and videos, organized by categories.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 19 with Create React App (using CRACO for configuration overrides)
- **Routing**: React Router DOM for client-side navigation with routes for home, category pages, story details, and admin dashboard
- **Styling**: Tailwind CSS with custom configuration, using CSS variables for theming (supports dark mode)
- **UI Components**: Radix UI primitives for accessible, unstyled components (dialogs, dropdowns, tabs, tooltips, etc.)
- **Component Library**: shadcn/ui pattern with class-variance-authority for component variants
- **Path Aliases**: `@/` alias configured in CRACO pointing to `src/` directory

### Backend Architecture
- **Framework**: Express.js server handling API routes and static file serving
- **File Uploads**: Multer middleware for handling image and video uploads, stored in `/uploads` directory
- **API Design**: RESTful endpoints under `/api/` prefix for story CRUD operations
- **Static Serving**: Serves frontend build files and uploaded media

### Data Storage
- **Database**: PostgreSQL via node-postgres (pg) driver
- **ORM**: Drizzle ORM for type-safe database queries and schema management
- **Schema**: Single `stories` table with fields for title, content, excerpt, category, author, image_url, video_url, and timestamps

### Deployment Configuration
- **Platform**: Configured for Vercel deployment
- **Routing**: URL rewrites route `/api/*` and `/uploads/*` to server, other routes to frontend build

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable

### Frontend Libraries
- **Axios**: HTTP client for API communication
- **Lucide React**: Icon library
- **React Hook Form + Zod**: Form handling with validation via `@hookform/resolvers`
- **Embla Carousel**: Carousel/slider functionality
- **date-fns**: Date formatting utilities

### Backend Libraries
- **Multer**: Multipart form data handling for file uploads
- **CORS**: Cross-origin resource sharing middleware
- **dotenv**: Environment variable management

### Build Tools
- **CRACO**: Create React App Configuration Override for custom webpack/babel configuration
- **PostCSS + Autoprefixer**: CSS processing pipeline for Tailwind