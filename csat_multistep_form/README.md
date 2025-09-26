# CSAT Multi-Step Form Application

A full-stack customer satisfaction survey application built with React, TypeScript, and Fastify. The application features a multi-step form interface with session persistence, real-time progress tracking, and a robust API backend.

## 🏗️ Architecture Overview

### Tech Stack

**Frontend:**

- React 19 with TypeScript
- Vite for build tooling
- TailwindCSS for styling
- Zustand for state management
- React Hook Form for form handling
- Tanstack Query for API state management
- Radix UI components
- React Router for navigation

**Backend:**

- Fastify web framework
- PostgreSQL database with Drizzle ORM
- **OpenAPI specification-driven development** (routes are auto-generated from OpenAPI spec!)
- TypeScript with ESM modules
- Pino for logging
- **fastify-openapi-glue** for automatic route generation from OpenAPI spec

**Infrastructure:**

- Docker containerization
- Vercel deployment support
- E2B sandbox environment
- PNPM workspace monorepo

## 📁 Project Structure

```
csat_multistep_form/
├── frontend/          # React application
│   ├── src/
│   │   ├── apis/     # API client and adapters
│   │   ├── components/  # UI components
│   │   ├── hooks/    # Custom React hooks
│   │   ├── pages/    # Page components
│   │   ├── store/    # Zustand state management
│   │   ├── styles/   # CSS and theme files
│   │   └── types/    # TypeScript definitions
│   └── dist/         # Production build output
│
├── backend/          # Fastify API server
│   ├── src/
│   │   ├── config/   # Configuration schemas
│   │   ├── db/       # Database schema and migrations
│   │   ├── handlers/ # API request handlers
│   │   ├── plugins/  # Fastify plugins
│   │   ├── repositories/ # Data access layer
│   │   ├── routes/   # API routes
│   │   └── services/ # Business logic layer
│   └── dist/         # Compiled JavaScript output
│
├── openapi/          # API specifications
│   ├── openapi_spec.yaml  # OpenAPI 3.1 specification
│   └── generated-types.d.ts # Auto-generated TypeScript types
│
├── api/              # Vercel serverless function
├── docker/           # Docker configuration
├── e2b/              # E2B sandbox configuration
└── scripts/          # Build and utility scripts
```

## 🚀 Features

### Survey Management

- **Multi-step form navigation** with progress tracking
- **Session persistence** across browser refreshes
- **Auto-save functionality** with debounced updates
- **Dynamic question types**: text, textarea, select, radio, checkbox, rating
- **Form validation** with real-time error feedback
- **Step-by-step progress bar** with visual indicators

### API Capabilities

- RESTful API following OpenAPI 3.1 specification
- Session-based survey state management
- CRUD operations for survey sessions
- Step navigation with validation
- Progress tracking endpoints

### 🔑 Important: OpenAPI-Driven Route Handling

**This application uses an OpenAPI-first approach for all business API routes!**

Unlike traditional Express/Fastify applications where you define routes manually in route files, this application:

1. **Defines all business API endpoints** in `/openapi/openapi_spec.yaml`
2. **Automatically generates routes** using the `fastify-openapi-glue` plugin
3. **Maps routes to handlers** based on the `operationId` in the OpenAPI spec
4. **Validates all requests/responses** against the OpenAPI schema automatically

#### How It Works:

- **OpenAPI Specification** (`/openapi/openapi_spec.yaml`): Contains all API endpoint definitions, request/response schemas, and validation rules
- **OpenAPI Glue Plugin** (`/backend/src/plugins/openapi-glue.ts`): Reads the spec and automatically creates all routes
- **Service Handlers** (`/backend/src/handlers/open-api-service-handlers.ts`): Contains the actual implementation for each endpoint
- **No Manual Route Files**: You won't find traditional route files for business endpoints (survey, sessions, etc.)

#### To Add New API Endpoints:

1. Edit `/openapi/openapi_spec.yaml` to define your new endpoint
2. Run `pnpm generate-types` in the openapi directory to update TypeScript types
3. Implement the handler function in `/backend/src/handlers/open-api-service-handlers.ts`
4. That's it! The route is automatically created and validated

#### Infrastructure vs Business Routes:

- **Infrastructure Routes** (health, monitoring): Defined traditionally in `/backend/src/routes/`
- **Business Routes** (all API endpoints): Defined in OpenAPI spec, no manual route files needed

### Database Schema

- **Survey Sessions**: Tracks active survey instances
- **Survey Steps**: Stores step metadata and question mappings
- **Survey Answers**: Persists user responses with JSON flexibility

## 🛠️ Installation

### Prerequisites

- Node.js >= 22.17.1
- PNPM ~10.14.0
- PostgreSQL database

### Available Scripts

**Root level:**

- `pnpm build` - Build all packages
- `pnpm test` - Run all tests
- `pnpm lint` - Lint all packages
- `pnpm typecheck` - Type check all packages
- `pnpm validate` - Run preflight checks and generate handlers

**Frontend:**

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm test` - Run tests
- `pnpm lint:fix` - Fix linting issues

**Backend:**

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Compile TypeScript
- `pnpm test` - Run tests
- `pnpm db:generate` - Generate database migrations
- `pnpm db:migrate` - Run database migrations

## 🔧 Configuration

### API Specification

The API is defined in `openapi/openapi_spec.yaml`. Modifications to the API should be made here first, then regenerate types and handlers.

### Database Configuration

Database connection is configured via the `APP_DATABASE_URL` environment variable. The schema uses Drizzle ORM for type-safe database operations.

### Frontend Themes

Multiple themes are available in `frontend/src/styles/`:

- Default theme
- Modern minimal
- Bold tech
- Neo-brutalism
- Art deco
- Gruvbox
- Sepia

## 📚 API Documentation

### Key Endpoints

- `POST /api/v1/survey-sessions` - Create new survey session
- `GET /api/v1/survey-sessions/{sessionId}` - Retrieve session state
- `PUT /api/v1/survey-sessions/{sessionId}/steps/{stepIndex}` - Save step answers
- `POST /api/v1/survey-sessions/{sessionId}/navigate` - Navigate between steps
- `GET /api/v1/survey-sessions/{sessionId}/progress` - Get progress information

### Response Formats

All API responses follow a consistent JSON structure with appropriate HTTP status codes and error handling.
