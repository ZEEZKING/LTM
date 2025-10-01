# TeamHub API

A team management API built with NestJS and clean architecture principles.

## Architecture

- **Domain Layer**: Core business entities and repository interfaces
- **Application Layer**: Use cases and business logic services
- **Infrastructure Layer**: Database implementations, external services
- **Presentation Layer**: Controllers, DTOs, and API endpoints

## Tech Stack

- NestJS
- Drizzle (PostgreSQL)
- JWT + Passport.js
- Swagger
- class-validator + class-transformer

## Features

- User authentication with JWT tokens
- Role-based access control
- Organization and team management
- Task assignment and tracking
- Activity logging
- API documentation

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database

### Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables
4. Create database: `createdb teamhub`
5. Run migrations: `npm run db:migrate`
6. Start development server: `npm run start:dev`

API available at `http://localhost:3000`
Documentation at `http://localhost:3000/api/docs`

## API Endpoints

### Authentication
- `POST /auth/register` - Register user
- `POST /auth/login` - Login user

### Users
- `GET /users` - Get all users (Admin only)
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user (Admin only)
- `DELETE /users/:id` - Delete user (Admin only)

### Organizations
- `POST /organizations` - Create organization
- `GET /organizations` - Get all organizations
- `GET /organizations/my` - Get user's organizations
- `GET /organizations/:id` - Get organization by ID
- `PUT /organizations/:id` - Update organization
- `DELETE /organizations/:id` - Delete organization

### Teams
- `POST /teams` - Create team
- `GET /teams` - Get all teams
- `GET /teams/:id` - Get team by ID
- `GET /teams/organization/:organizationId` - Get teams by organization
- `PUT /teams/:id` - Update team
- `DELETE /teams/:id` - Delete team
- `POST /teams/members` - Add team member
- `DELETE /teams/:teamId/members/:userId` - Remove team member
- `GET /teams/:id/members` - Get team members

### Tasks
- `POST /tasks` - Create task
- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get task by ID
- `GET /tasks/team/:teamId` - Get tasks by team
- `GET /tasks/assigned/:userId` - Get assigned tasks
- `PUT /tasks/:id` - Update task
- `PUT /tasks/:id/status` - Update task status
- `DELETE /tasks/:id` - Delete task

### Activity Logs
- `GET /activity-logs` - Get all activity logs
- `GET /activity-logs/user/:userId` - Get user activity logs

## Authentication

Use JWT tokens in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```