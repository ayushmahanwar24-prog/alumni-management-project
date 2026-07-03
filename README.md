# Alumni Management System

A production-ready SaaS-style Alumni Management System built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB Atlas, and JWT authentication.

## Structure

```txt
client/   React frontend
server/   Express backend
```

## Prerequisites

- Node.js 20+
- MongoDB Atlas connection string
- MongoDB Compass for inspecting the cloud database

## Setup

```bash
npm run install:all
cp server/.env.example server/.env
cp client/.env.example client/.env
npm run dev
```

In `server/.env`, set:

```txt
MONGODB_URI=your-mongodb-atlas-connection-string
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
```

## Scripts

- `npm run dev` starts both frontend and backend.
- `npm run build` builds the frontend.
- `npm start` runs the backend in production mode.

## Current Progress

1. Project structure initialized.
2. Backend foundation added:
   - Express API server
   - MongoDB Atlas-ready connection
   - Environment validation
   - Security middleware
   - Rate limiting
   - Centralized error handling
   - `/api/health` route
3. Authentication backend added:
   - User model with hashed passwords
   - JWT token creation and verification
   - Signup route: `POST /api/auth/signup`
   - Login route: `POST /api/auth/login`
   - Current user route: `GET /api/auth/me`
   - Protected-route middleware
4. Frontend foundation added:
   - React + Vite app shell
   - Tailwind CSS styling
   - Login and signup pages
   - JWT auth state with Zustand
   - Protected dashboard route
   - SaaS-style dashboard layout
   - Frontend API integration with the Express backend

## Backend API

Base URL:

```txt
http://localhost:5000/api
```

Auth endpoints:

```txt
POST /auth/signup
POST /auth/login
GET /auth/me
```

Health endpoint:

```txt
GET /health
```
