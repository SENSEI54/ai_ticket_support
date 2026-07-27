# AI Customer Support Ticket Management System

A full-stack AI-powered Customer Support Ticket Management System built using **React**, **Node.js (Express)**, **MongoDB**, and **Google Gemini AI**. The application allows customers to submit support requests, receive AI-generated responses, and enables administrators to manage and track support tickets through a dedicated dashboard.

---

## Features

| Feature | Description |
|---------|-------------|
| Create Support Ticket | Customers can submit their name, email, and support question. |
| AI Generated Response | Google Gemini generates a contextual response for every support request. |
| Automatic Ticket Categorization | Tickets are automatically categorized as **Technical**, **Billing**, **Account**, or **General** using AI. |
| Customer Chat Interface | Customers can continue the conversation within the same support ticket. |
| Admin Dashboard | View all support tickets, search, filter, and manage ticket status. |
| Manual Admin Reply | Administrators can send manual responses without triggering AI. |
| Ticket Status Management | Update ticket status between **Open** and **Resolved**. |
| Search & Filter | Search tickets by customer name or email and filter by category or status. |
| Device Session Tracking | Uses a unique device token stored in local storage to identify customer sessions. |
| Responsive UI | Clean and modern interface built with Tailwind CSS and shadcn/ui components. |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js, Vite, Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| AI | Google Gemini API |

---

## Project Structure

```text
TicketSupport/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# Project Setup

## Prerequisites

- Node.js (v18 or above)
- npm
- MongoDB (Local or Atlas)
- Google Gemini API Key

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ticketsupport
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Start the backend server.

```bash
npm run dev
```

The backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on:

```
http://localhost:3000
```

---

## Application Routes

| Route | Description |
|-------|-------------|
| `/` | Customer Support Portal |
| `/admin` | Admin Dashboard |
| `/api/health` | Backend Health Check |

---

# Limitations

- Authentication and authorization are intentionally not implemented as they were outside the scope of the assignment.
- AI responses depend on the quality and availability of the Google Gemini API.
- Device identification is based on browser local storage and is not a replacement for user authentication.
- The application is intended as a demonstration project and does not include production features such as email notifications, file attachments, or role-based access control.

---

## License

This project is licensed under the MIT License.
