# Student Management System

React, Tailwind CSS v4, Express, MongoDB and Mongoose. Add, list and delete students. No Multer; JSON requests.

## Setup
Requires Node.js 20.19+ or 22.12+ and MongoDB (local or Atlas).

1. In backend, copy `.env.example` to `.env` and set MONGO_URI to your MongoDB connection string. The example uses local MongoDB.
2. In backend: `npm install` then `npm run dev`.
3. In frontend: `npm install` then `npm run dev`.
4. Open http://localhost:5173 (or the URL printed by Vite).

Backend runs on port 4000. API: POST /api/students/add, GET /api/students, DELETE /api/students/:id.
