# CodeLab - Interactive Coding Challenge Platform

## Overview
CodeLab is a LeetCode-style interactive coding challenge platform where users solve algorithmic problems in a browser-based IDE, test code against real test cases, and track progress.

## Tech Stack
- **Frontend**: React + Vite + TypeScript + Tailwind CSS v4 + Monaco Editor
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: Session-based (express-session + memorystore)
- **State Management**: Zustand + TanStack React Query
- **Routing**: Wouter (client-side)

## Project Structure
```
/
├── client/src/           # React frontend
│   ├── components/       # Shared components (Navbar)
│   ├── pages/            # Page components
│   ├── hooks/            # Custom hooks (useAuth)
│   ├── lib/              # Utilities (api client, utils)
│   └── index.css         # Tailwind theme + custom styles
├── server/src/           # Express backend
│   ├── db/               # Database (schema, seed, connection)
│   ├── routes/           # API routes (auth, problems, submissions, progress, leaderboard)
│   ├── middleware/       # Auth middleware
│   └── utils/            # Code executor (JS VM sandbox)
├── shared/               # Shared TypeScript types
├── index.html            # Vite entry point
├── vite.config.ts        # Vite configuration
└── package.json
```

## Features
- **Problem Library**: 12 seeded problems (Easy/Medium/Hard) with tags, examples, constraints, hints
- **Code Editor**: Monaco Editor with JS/TS/Python language support, syntax highlighting, autocomplete
- **Code Execution**: JavaScript/TypeScript executed server-side in Node.js VM sandbox
- **Run vs Submit**: Run tests against sample cases; Submit tests against all (including hidden) cases
- **Verdicts**: Accepted, Wrong Answer, Time Limit Exceeded, Runtime Error
- **Progress Tracking**: Solved counters by difficulty, progress rings, activity heatmap, streak
- **Leaderboard**: Ranked by problems solved with difficulty breakdown
- **User Auth**: Registration, login, session management
- **Submission History**: Per-problem submission history with code restore

## API Routes
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `GET /api/problems` - List problems (search, filter, pagination)
- `GET /api/problems/tags` - Get all tags with counts
- `GET /api/problems/:slug` - Get problem detail
- `POST /api/submissions/run` - Run code against sample tests
- `POST /api/submissions/submit` - Submit code against all tests
- `GET /api/submissions/history/:problemId` - Submission history
- `GET /api/progress` - User progress stats
- `GET /api/leaderboard` - Global leaderboard

## Database
PostgreSQL with tables: users, problems, test_cases, submissions, daily_activity.
Tables are auto-created on server start. Seed data includes 12 algorithmic problems.

## Running
The app runs on port 5000 via `npx tsx server/src/index.ts`. Vite dev server is integrated as middleware for HMR.
