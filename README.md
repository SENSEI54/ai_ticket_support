# AI Customer Support Ticket Management System

A production-grade, full-stack AI-powered Customer Support Ticket Management System built with React, Express.js, MongoDB with Mongoose, Google Gemini AI, and Tailwind CSS + shadcn UI component styling.

The platform provides multi-turn **interactive AI support chat threads**, **device session token identification**, **on-the-fly dynamic category tag re-classification**, and a clean **Admin Operations Dashboard** following SOLID principles.

---

## Important Notice on Authentication & Authorization

> **Note on Authentication & Authorization:**
> In accordance with the initial project prompt requirements, **Authentication and Authorization services (user login, JWT tokens, role-based access control, etc.) are intentionally excluded** from this project. The assignment focuses on AI integration, automated categorization, device session identification, and ticket thread management.

---

## Key Features

- **Interactive AI Support Threads**: Customer support tickets function as live chat threads. Users submit queries and Google Gemini AI automatically categorizes the ticket and generates contextual support responses.
- **On-The-Fly Dynamic Tag Re-Classification**: As customer chat threads evolve, Google Gemini AI re-evaluates the context and dynamically updates ticket category tags (`Technical`, `Billing`, `Account`, `General`) on the fly.
- **Device Identification & Session Tokens**: Unique device tokens are cached in `localStorage` with a 30-day validity window (`x-device-token`), enabling customer session isolation.
- **Separated URL Routes**:
  - `http://localhost:3000/` : **Customer Desk Portal** for submitting tickets and chatting with AI.
  - `http://localhost:3000/admin` : **Admin Operations Dashboard** for support agents to review tickets, filter by tags/status, and send custom manual agent replies.
- **Admin Manual Custom Messaging**: Support agents on the `/admin` portal can post direct custom messages to customers without triggering automated AI calls.
- **SOLID Architecture**: Strict separation of concerns (Controllers, Services, Repositories, Models, Config) with zero code comments.

---

## Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, Lucide Icons, Radix UI / shadcn design primitives, Axios, React Router DOM
- **Backend**: Node.js, Express.js, Mongoose ODM
- **Database**: MongoDB (Atlas or Local instance with automatic in-memory fallback)
- **AI Engine**: Google Gemini API (`gemini-3.6-flash`, `gemini-3.5-flash`, `gemini-flash-latest`) via direct Google Generative Language REST endpoints

---

## Project Structure

```text
TicketSupport/
├── backend/
│   ├── src/
│   │   ├── config/          # DB & Gemini API configurations
│   │   ├── controllers/     # Thin HTTP controllers
│   │   ├── middlewares/     # Error middleware
│   │   ├── models/          # Mongoose Ticket schema
│   │   ├── repositories/    # Data access layer with fallback
│   │   ├── routes/          # Express API routes
│   │   ├── services/        # Gemini AI & Ticket domain logic
│   │   └── app.js           # Server entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components & shadcn primitives
│   │   ├── context/         # React Ticket Context
│   │   ├── pages/           # CustomerPortal (/) & AdminDashboard (/admin)
│   │   ├── services/        # Axios API client
│   │   └── utils/           # Device token & date formatting helpers
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## Step-by-Step Setup Guide

### 1. Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- MongoDB instance (Local or MongoDB Atlas connection string)
- Google Gemini API Key (from [Google AI Studio](https://aistudio.google.com/))

---

### 2. Backend Setup

1. Open terminal and navigate to `backend`:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file in `backend/` directory (or copy from `.env.example`):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ticketsupport
   GEMINI_API_KEY=YOUR_GOOGLE_GEMINI_API_KEY_HERE
   ```

4. Start the backend server:
   ```bash
   npm start
   # or development mode with watching:
   npm run dev
   ```

   *The backend server will run on `http://localhost:5000`.*

---

### 3. Frontend Setup

1. Open a new terminal window and navigate to `frontend`:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start Vite dev server:
   ```bash
   npm run dev
   ```

   *The application will open at `http://localhost:3000/`.*

---

## Application Access URLs

- **Customer Desk Portal**: [http://localhost:3000/](http://localhost:3000/)
- **Admin Operations Portal**: [http://localhost:3000/admin](http://localhost:3000/admin)
- **Backend Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## License

This project is released under the MIT License.
