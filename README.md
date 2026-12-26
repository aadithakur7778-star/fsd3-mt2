# Campus Facility Complaint Management System

Full Stack Development – MT2 Practical Examination project built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

Students can submit complaints about campus facilities and track/manage complaint statuses (`Pending`, `In Progress`, `Resolved`) through a clean web interface backed by REST APIs and MongoDB.

---

## Student Details & Live Deployment Links

| Item | Details / Link |
| --- | --- |
| **Student Name** | Aditya Singh |
| **Roll Number** | `2500320100099` |
| **Live Frontend (Render)** | [https://fsd3-mt2-frontend-y7uf.onrender.com](https://fsd3-mt2-frontend-y7uf.onrender.com) |
| **Live Backend API (Render)** | [https://fsd3-mt2-backend-s8nb.onrender.com](https://fsd3-mt2-backend-s8nb.onrender.com) |
| **API Health Check** | [https://fsd3-mt2-backend-s8nb.onrender.com/api/health](https://fsd3-mt2-backend-s8nb.onrender.com/api/health) |
| **Dashboard Stats API** | [https://fsd3-mt2-backend-s8nb.onrender.com/api/dashboard](https://fsd3-mt2-backend-s8nb.onrender.com/api/dashboard) |
| **Complaints API** | [https://fsd3-mt2-backend-s8nb.onrender.com/api/complaints](https://fsd3-mt2-backend-s8nb.onrender.com/api/complaints) |
| **Frontend Source** | [`frontend/`](./frontend) |
| **Backend Source** | [`backend/`](./backend) |

> **Note:** Both services run on Render's free tier. If the backend has been idle, the first API request may take ~30–50 seconds while the server wakes up.

---

## Tech Stack

- **Frontend:** React.js (Vite), React Router DOM, Fetch API, CSS3
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB, Mongoose (`CampusComplaintDB` / `complaints` collection)

---

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## Features

### Module 1: Submit Complaint
- Submit complaints with `studentName`, `rollNumber`, `email`, `category`, `location`, and `description`.
- Allowed categories: `Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`.
- Client-side and Mongoose schema validation.
- Every newly submitted complaint is automatically assigned initial status `Pending`.

### Module 2: View and Manage Complaints
- **Dashboard:** Displays Total, Pending, In Progress, and Resolved complaint counts from `GET /api/dashboard`, status breakdown bar, and recent complaints.
- **All Complaints:** Displays complaints in a responsive table with:
  - Search by roll number (`?rollNumber=...`)
  - Filter by category (`?category=...`)
  - Filter by status (`?status=...`)
  - Quick inline status update
  - Delete complaint with confirmation
- **Complaint Details:** Shows complete complaint details with `createdAt` / `updatedAt` timestamps, buttons to mark `In Progress` or `Resolved`, full status selector, inline edit form, and delete option.
- **Footer:** Displays student name and roll number on every page (`frontend/src/components/Footer.jsx`).

---

## Database Schema

- **Database:** `CampusComplaintDB`
- **Collection:** `complaints`
- **Timestamps:** Enabled (`createdAt`, `updatedAt`)

| Field | Type | Validation |
| --- | --- | --- |
| `studentName` | String | Required, trimmed, 2–100 chars |
| `rollNumber` | String | Required, trimmed, max 30 chars |
| `email` | String | Required, trimmed, lowercase, valid email format |
| `category` | String | Required, enum of 7 allowed categories |
| `location` | String | Required, trimmed, 2–150 chars |
| `description` | String | Required, trimmed, 10–1000 chars |
| `status` | String | Enum: `Pending`, `In Progress`, `Resolved` (default: `Pending`) |

---

## REST API Endpoints

### Complaints API

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/complaints` | Submit a new complaint (status forced to `Pending`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=&category=&status=`) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details and/or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |

### Dashboard API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Returns `{ total, pending, inProgress, resolved }` |

### Health Check

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns `{ status: "ok" }` |

---

## Local Setup & Execution

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas connection string or local MongoDB instance

### 1. Configure Student Details in Footer
Open `frontend/src/components/Footer.jsx` and replace `YOUR_ROLL_NUMBER` (and confirm `STUDENT_NAME`) with your own Roll Number and Name.

### 2. Run the Backend
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` and set your `MONGO_URI` (e.g. your MongoDB Atlas URI or `mongodb://127.0.0.1:27017/CampusComplaintDB`). Then start the server:
```bash
npm run dev
# or for production:
npm start
```
Backend runs on `http://localhost:5000`.

### 3. Run the Frontend
In a separate terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs on `http://localhost:5173`.

---

## Deployment on Render

### Backend (Web Service)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI` = your MongoDB Atlas connection string
  - `CLIENT_URL` = your deployed Render frontend URL (e.g. `https://fsd3-mt2-frontend.onrender.com`)
  - `PORT` = automatically provided by Render

### Frontend (Static Site)
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_BASE_URL` = your deployed Render backend URL (e.g. `https://fsd3-mt2-backend.onrender.com`)
- **Redirects / Rewrites Rule (for React Router):**
  - Source: `/*` → Destination: `/index.html` (Action: `Rewrite`)

---

## GitHub Submission Checklist

Before pushing to GitHub repository `fsd3-mt2`:
- Update `STUDENT_ROLL_NUMBER` and `STUDENT_NAME` in `frontend/src/components/Footer.jsx`.
- Verify `.env` and `node_modules/` are NOT tracked (covered by `.gitignore`).
- Initialize git, commit, and push to your GitHub repo named `fsd3-mt2`:
```bash
git init
git add .
git commit -m "Initial commit: Campus Facility Complaint Management System"
git branch -M main
git remote add origin https://github.com/<your-username>/fsd3-mt2.git
git push -u origin main
```
