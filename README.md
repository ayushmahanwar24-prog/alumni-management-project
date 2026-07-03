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

### ✅ Completed Features

1. **Project Structure**
   - Full-stack directory organization
   - Backend and frontend separation
   - Environment configuration

2. **Backend Foundation**
   - Express API server with middleware (CORS, helmet, rate limiting)
   - MongoDB Atlas connection with Mongoose
   - Environment validation with Zod
   - Centralized error handling
   - `/api/health` route for monitoring

3. **Authentication System**
   - User model with bcrypt password hashing
   - JWT token creation and verification
   - Auth endpoints:
     - `POST /api/auth/signup` — Register new user
     - `POST /api/auth/login` — Login user
     - `GET /api/auth/me` — Get current user (protected)
   - Protected-route middleware

4. **Alumni Management**
   - AlumniProfile model with full schema (name, batch, department, employment, CV, etc.)
   - CRUD endpoints: `GET`, `POST`, `PATCH`, `DELETE /api/alumni`
   - Full-text search on profiles
   - Filter by batch, department, city
   - Ownership-based authorization

5. **Jobs Module**
   - Job model with salary, skills, qualifications
   - CRUD endpoints for job posts
   - Role-based access (admin/company can post)
   - Status tracking (open/closed)

6. **Events Module**
   - Event model with date, capacity, registrations
   - Event types: Webinar, Meetup, Conference, Workshop, Networking
   - Admin-only creation
   - Event discovery by date

7. **Analytics Dashboard**
   - Real-time counts: Alumni, Jobs, Events
   - Breakdowns: Alumni by batch, company, location
   - Aggregation pipelines using MongoDB

8. **Frontend Foundation**
   - React 18 + Vite with HMR
   - Tailwind CSS styling (custom design system)
   - React Router 7 with protected routes
   - Zustand state management (auth)
   - Axios API client with JWT interceptors
   - Toast notifications (react-hot-toast)

9. **Frontend Pages**
   - **Login/Signup** — Auth flows with validation
   - **Dashboard** — Analytics, stats, batch/company/location breakdowns
   - **Alumni** — Search & list alumni profiles
   - **Jobs** — Browse opportunities, role-based job posting
   - **Events** — Event discovery and creation (admin)
   - **App Layout** — Responsive sidebar navigation, user profile, logout

10. **Security & Validation**
    - Bcryptjs password hashing
    - JWT token-based auth
    - Role-based access control (admin, alumni, company)
    - Zod schema validation on all inputs
    - CORS with origin whitelist
    - Rate limiting (300 req/15min)
    - Helmet for HTTP headers

## Backend API

Base URL: `http://localhost:5000/api`

### Auth Endpoints

```txt
POST /auth/signup
Body: { name, email, password }
Response: { user, token }

POST /auth/login
Body: { email, password }
Response: { user, token }

GET /auth/me (protected)
Response: { user }
```

### Alumni Endpoints

```txt
GET /alumni?search=&batch=&department=&city=
Response: { alumni: [...] }

POST /alumni (protected)
Body: { fullName, batch, department, email, phone, city, employment, linkedinProfile, cvLink, bio }
Response: { alumni }

PATCH /alumni/:id (protected)
Body: { ...partial alumniProfile }
Response: { alumni }

DELETE /alumni/:id (protected, admin only)
Response: 204 No Content
```

### Jobs Endpoints

```txt
GET /jobs?search=
Response: { jobs: [...] }

POST /jobs (protected, admin/company only)
Body: { title, description, company, location, jobType, salary, requiredSkills, qualifications, deadline, applicationLink, contactEmail }
Response: { job }

PATCH /jobs/:id (protected, owner/admin)

DELETE /jobs/:id (protected, owner/admin)
```

### Events Endpoints

```txt
GET /events
Response: { events: [...] }

POST /events (protected, admin only)
Body: { title, description, eventDate, location, eventType, capacity, registrationLink, thumbnail }
Response: { event }

PATCH /events/:id (protected, admin)

DELETE /events/:id (protected, admin)
```

### Analytics Endpoints

```txt
GET /analytics/dashboard (protected)
Response: { 
  totals: { alumni, jobs, events },
  byBatch: [...],
  byCompany: [...],
  byLocation: [...]
}
```

### Health Endpoint

```txt
GET /health
Response: { status: "ok", timestamp }
```

## Frontend Routes

```txt
/login              — Public, redirects to dashboard if authenticated
/signup             — Public, redirects to dashboard if authenticated
/dashboard          — Protected, shows analytics
/alumni             — Protected, list & search alumni
/jobs               — Protected, browse jobs, post (role-based)
/events             — Protected, browse events, create (admin)
```

## Deployment

### Frontend (Vercel)

```bash
cd client
vercel deploy
```

Set `VITE_API_URL` environment variable to your backend URL.

### Backend (Railway/Heroku)

```bash
cd server
git push heroku main
```

Set environment variables:
- `MONGODB_URI`
- `JWT_SECRET`
- `CLIENT_URL`
- `NODE_ENV=production`

## Getting Started

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Setup MongoDB Atlas
- Create a MongoDB Atlas cluster at https://www.mongodb.com/cloud/atlas
- Get your connection string
- Add it to `server/.env`

### 3. Configure Environment
```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Edit `server/.env`:
```
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alumni
JWT_SECRET=your-super-secret-key-at-least-32-characters-long
JWT_EXPIRES_IN=7d
```

### 4. Run Development Server
```bash
npm run dev
```

Visit:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Testing the API

### 1. Create an Account
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### 3. Create Alumni Profile
```bash
curl -X POST http://localhost:5000/api/alumni \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "fullName":"John Doe",
    "batch":2020,
    "department":"Computer Science",
    "email":"john@example.com",
    "city":"New York",
    "employment":{
      "company":"Tech Corp",
      "designation":"Senior Developer"
    }
  }'
```

## Next Steps

- ✅ All core models, controllers, and validators are complete
- ✅ All frontend pages and components are implemented
- Add email notifications for events and job alerts
- Add user profile editing page
- Add advanced filtering and sorting
- Add job application tracking
- Add event attendance statistics
- Deploy to production

## License

MIT
