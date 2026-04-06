# Taskboard

REST API with JWT authentication and role-based access control. Built from scratch with Node.js, TypeScript, Express and PostgreSQL.

## Stack

- **Node.js + Express** — HTTP server
- **TypeScript** — type safety
- **PostgreSQL** — database
- **Prisma** — ORM
- **JWT + bcryptjs** — authentication

## Features

- User registration and login
- JWT-based auth middleware (Bearer token)
- Role-based access control — `admin` can manage any task, `user` only their own
- Full task CRUD: create, list, update, delete

## Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and receive a JWT |

### Tasks (requires Authorization header)
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/tasks` | Get all tasks for the logged-in user |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Setup

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Run migrations
npx prisma migrate dev

# Start the server
npm run dev
```

## Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/taskboard
JWT_SECRET=your_secret_key
```
