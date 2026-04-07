# Hospital Management System

A full-stack hospital management project with a React frontend, an Express API, and a PostgreSQL database managed through Prisma.

This project covers core hospital workflows such as authentication, patient registration, doctor management, appointments, wards, beds, admissions, scan reports, and an AI-assisted medical guidance chat.

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express
- Prisma ORM
- PostgreSQL
- JWT authentication
- bcrypt

### AI Integration
- Groq Chat Completions API

## Project Structure

```text
hos/
|-- backend/
|   |-- config/
|   |-- controller/
|   |-- middleware/
|   |-- prisma/
|   |-- routes/
|   |-- services/
|   |-- docker-compose.yml
|   |-- package.json
|   `-- server.js
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- layout/
|   |   |-- pages/
|   |   `-- services/
|   `-- package.json
`-- README.md
```

## Main Features

- Role-based users: `ADMIN`, `DOCTOR`, `PATIENT`
- User login and registration
- Admin dashboard with doctor, patient, and appointment counts
- Doctor management
- Patient registration and patient dashboard
- Appointment booking and doctor appointment updates
- Ward and bed management
- Patient admission to beds
- Patient scan report upload and retrieval
- AI medical chat for basic health guidance

## Database Models

The Prisma schema currently includes:

- `User`
- `Patient`
- `Doctor`
- `Appointment`
- `MedicalRecord`
- `Ward`
- `Bed`
- `ScanReport`

## Prerequisites

Make sure these are installed before running the project:

- Node.js 18+
- npm
- PostgreSQL
- Docker Desktop (optional, if you want to start PostgreSQL with Docker)

## Environment Variables

Create a `.env` file inside [backend](/c:/Users/neela/OneDrive/Desktop/pro/hos/backend) with:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hms?schema=public"
JWT_SECRET="your_jwt_secret_here"
GROQ_API_KEY="your_groq_api_key_here"
PORT=5000
```

Notes:

- `DATABASE_URL` is required by Prisma.
- `JWT_SECRET` is required for login and protected routes.
- `GROQ_API_KEY` is required only for the AI chat endpoint.
- The frontend currently calls the backend at `http://localhost:5000/api`.

## Setup and Run

### 1. Start PostgreSQL

If you want to use Docker, run this inside [backend](/c:/Users/neela/OneDrive/Desktop/pro/hos/backend):

```bash
docker compose up -d
```

This starts PostgreSQL with:

- database: `hms`
- username: `postgres`
- password: `postgres`
- port: `5432`

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd frontend
npm install
```

### 4. Run Prisma migration

Inside [backend](/c:/Users/neela/OneDrive/Desktop/pro/hos/backend):

```bash
npx prisma migrate dev
```

### 5. Seed demo data

Inside [backend](/c:/Users/neela/OneDrive/Desktop/pro/hos/backend):

```bash
npm run seed
```

### 6. Start the backend

Inside [backend](/c:/Users/neela/OneDrive/Desktop/pro/hos/backend):

```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### 7. Start the frontend

Inside [frontend](/c:/Users/neela/OneDrive/Desktop/pro/hos/frontend):

```bash
npm run dev
```

Frontend runs on the Vite local URL, usually `http://localhost:5173`

## Demo Seed Data

After running `npm run seed` in the backend, the project creates sample users with password:

```text
123456
```

Sample accounts:

- Admin: `admin@hospital.com`
- Doctor: `rahul@hospital.com`
- Doctor: `priya@hospital.com`
- Doctor: `arjun@hospital.com`
- Doctor: `kavya@hospital.com`
- Patient: `john@hospital.com`
- Patient: `jane@hospital.com`

## Frontend Routes

The frontend currently includes these main pages:

- `/` - Login
- `/register` - Patient registration
- `/forgot-password`
- `/reset-password`
- `/admin` - Admin dashboard
- `/doctor` - Doctor dashboard
- `/patient` - Patient dashboard
- `/ai` - AI chat
- `/book-appointment`
- `/doctors`
- `/wards`
- `/admissions`
- `/doc-appointments`
- `/scans`

## API Overview

Base URL:

```text
http://localhost:5000/api
```

Main route groups:

- `/auth`
- `/patients`
- `/appointments`
- `/wards`
- `/beds`
- `/scans`
- `/ai`
- `/doctors`
- `/admin`

Important endpoints:

- `POST /auth/register`
- `POST /auth/login`
- `GET /patients`
- `POST /patients/register`
- `POST /patients/assign-bed`
- `GET /patients/dashboard`
- `POST /appointments`
- `GET /appointments`
- `GET /wards`
- `POST /wards`
- `GET /beds`
- `POST /beds`
- `GET /beds/available`
- `GET /doctors`
- `GET /doctors/appointments`
- `PUT /doctors/appointments/:id`
- `GET /admin/dashboard`
- `GET /admin/doctors`
- `POST /admin/doctors`
- `POST /admin/admit-patient`
- `POST /ai/medical-chat`

Some routes require a Bearer token generated during login.

## Available Scripts

### Backend

Inside [backend](/c:/Users/neela/OneDrive/Desktop/pro/hos/backend):

- `npm run dev` - start backend with nodemon
- `npm run seed` - insert demo data

### Frontend

Inside [frontend](/c:/Users/neela/OneDrive/Desktop/pro/hos/frontend):

- `npm run dev` - start Vite dev server
- `npm run build` - build production frontend
- `npm run lint` - run ESLint
- `npm run preview` - preview production build

## Current Limitations

- There is no root workspace script to start frontend and backend together.
- No automated tests are configured yet.
- The frontend API base URL is hardcoded to `http://localhost:5000/api`.
- AI chat depends on a valid `GROQ_API_KEY`.

## Future Improvements

- Add a root-level script for running both apps together
- Add `.env.example` files
- Add automated tests for backend routes and frontend pages
- Move the frontend API URL into environment variables
- Add deployment instructions

## License

This project does not currently define a project license.
