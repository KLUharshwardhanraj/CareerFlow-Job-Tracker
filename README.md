# CareerFlow - MERN Job Application Tracker

CareerFlow is a full-stack MERN application for organizing job applications, tracking progress through the hiring pipeline, and notifying students about application status changes.

## Key Features

- Real-time pipeline stats for total applications and every application stage
- Search by company or role and filter applications with status pills
- Locked, color-coded status badges with inline full-record editing
- Student name and email management
- Custom Gmail SMTP status notifications
- Persistent email delivery badges with recipient and delivery date
- Responsive dashboard experience for desktop and mobile

## Tech Stack

- MongoDB Atlas
- Express.js
- React
- Vite
- Node.js
- Mongoose
- Nodemailer

## Project Structure

```text
backend/
├── config/
│   └── db.js
├── controllers/
│   └── applicationController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Application.js
├── routes/
│   └── applicationRoutes.js
├── .env.example
├── package.json
└── server.js

frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ApplicationForm.jsx
│   │   ├── ApplicationList.jsx
│   │   ├── FilterBar.jsx
│   │   └── StatsBar.jsx
│   ├── services/
│   │   └── applicationService.js
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## REST API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/applications` | List applications. Supports optional `status` and `search` query parameters. |
| `POST` | `/api/applications` | Create a job application. |
| `PATCH` | `/api/applications/:id` | Update editable application fields. |
| `DELETE` | `/api/applications/:id` | Delete an application. |
| `POST` | `/api/applications/:id/send-email` | Send a status email and persist delivery details. |

## Local Setup

### Backend

1. Open a terminal in `backend/`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. Set `MONGO_URI` to a MongoDB Atlas connection string.
5. Optionally set `EMAIL_USER` and `EMAIL_PASS` to Gmail SMTP credentials. If omitted, the email handler uses an Ethereal test account.
6. Start the API:

   ```bash
   npm run dev
   ```

The backend runs on `http://localhost:5000` by default.

### Frontend

1. Open a new terminal in `frontend/`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file and set the API URL:

   ```text
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the Vite development server:

   ```bash
   npm run dev
   ```

Open the URL printed by Vite, normally `http://localhost:5173`.


## Known Limitations & Future Scope

- **Single-User Workspace:** Authentication (JWT/OAuth) is not yet implemented, so all records currently share a single workspace rather than role-based recruiter/student accounts.
- **Synchronous Email Delivery:** Status emails are sent inline during the HTTP request; high-volume usage would benefit from a background job queue and rate limiting.
- **No Pagination or Bulk Import:** Applications load in a single list view without server-side pagination or CSV import/export.
- **Local Deployment:** Configured for local development (`localhost:5173` and `localhost:5000`) rather than hosted cloud deployment.