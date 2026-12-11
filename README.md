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



## Application Architecture

CareerFlow follows a decoupled client-server MERN architecture with a single source of truth on the frontend and an MVC-style separation on the backend:

```text
┌─────────────────────────────┐      REST API (JSON / HTTP)      ┌──────────────────────────────┐
│   React + Vite Frontend     │ ───────────────────────────────► │   Node.js + Express Server   │
│   (http://localhost:5173)   │ ◄─────────────────────────────── │   (http://localhost:5000)    │
│                             │                                  │                              │
│ • App.jsx (Master State)    │                                  │ • applicationRoutes.js       │
│ • StatsBar (Live Counters)  │                                  │ • applicationController.js   │
│ • FilterBar (Search/Pills)  │                                  │ • Application.js (Schema)    │
│ • ApplicationList (Cards)   │                                  └──────────────┬───────────────┘
└─────────────────────────────┘                                                 │
                                                                 ┌──────────────┴───────────────┐
                                                                 ▼                              ▼
                                                    ┌────────────────────────┐     ┌────────────────────────┐
                                                    │     MongoDB Atlas      │     │   Nodemailer SMTP      │
                                                    │  (Cloud Persistence)   │     │ (Gmail / Ethereal Mail)│
                                                    └────────────────────────┘     └────────────────────────┘


```



## Application Demonstration & Screenshots

### How to Use the App
1. Open `http://localhost:5173` to view the application counts (Total, Applied, OA, Interview, Offer, Rejected) and existing cards.
2. Click Add Application to enter the company name, role, student details, work mode, and notes, then save it to MongoDB.
3. Status badges are locked on the cards by default so they do not change by mistake. Click Edit on any card to update fields or change the hiring stage, then click Save.
4. Click Send Email on a card to open the email box, edit the subject or message if needed, and send it via Gmail SMTP. Once sent, a green confirmation badge and date appear on the card.
5. Use the search bar or stage filter buttons at the top to find specific applications, or click the delete icon to remove an entry.

### Screenshots

1. Main Dashboard and Application Stats
![Dashboard and Pipeline Stats](screenshots/dashboard.jpg)

2. Inline Card Editing
![Inline Application Edit](screenshots/inline-edit.jpg)

3. Custom Email Composer
![Inline Email Composer](screenshots/email-composer.jpg)

4. Email Delivered in Gmail
![Gmail Delivery Confirmation](screenshots/gmail-delivery.png)

## AI Development Experience (Using Code0)

I used Code0 in VS Code while building this project to speed up initial setup and boilerplate code. After generating starting code for routes, controllers, and React components, I tested every endpoint locally with MongoDB Atlas and Gmail SMTP, adjusted the UI flow where needed, and fixed issues like accidental status clicks and environment variable handling.

### Specific Tasks Completed with Code0
1. Built the initial Express routes (`applicationRoutes.js`), controller CRUD functions (`applicationController.js`), and the Mongoose `Application` schema.
2. Added the `/api/applications/:id/send-email` endpoint using Nodemailer with Gmail SMTP and an Ethereal fallback for testing.
3. Updated the frontend cards to replace always-open status dropdowns with locked badges and an inline Edit/Save mode connected to `PATCH` requests.
4. Added `.env.example` files and verified `.gitignore` rules so database credentials and app passwords stay out of GitHub.

## Known Limitations

- No user login or authentication yet, so all applications are stored in a single shared workspace.
- Emails are sent synchronously during the API request without a background queue or rate limiter.
- All records load on a single page without pagination or CSV import/export.
- Configured to run locally (`localhost:5173` and `localhost:5000`) rather than hosted on a cloud server.