# AI Lite Restaurant Manager 🍽️

A lightweight, modern restaurant booking and management web application built with **React**, **Node.js**, **Express**, **Prisma**, and **PostgreSQL**, enhanced with optional **AI-powered table suggestions using Google Gemini**.

---

## 🚀 Features

### ⭐ Customer Side

* **Book a table online** (name, email, party size, time)
* **Check booking status** using booking ID
* Get **email notifications** when table is almost ready
* Clean, mobile-friendly UI

### ⭐ Staff Side

* **Login system** for staff (JWT auth)
* **Dashboard** to view:

  * Upcoming bookings
  * Table statuses (FREE / RESERVED / OCCUPIED)
* **Assign / update tables** for bookings
* Mark tables as **Free/OCCUPIED/Reserved**
* **Send email notifications** with one click
* Optional **AI-powered table assignment** using Google Gemini

### ⭐ AI Agent (Optional)

* Suggests best table based on:

  * party size
  * availability
  * capacity
* Suggests estimated arrival time

---

## 🏗️ Tech Stack

### **Frontend**

* React (Vite)
* TypeScript
* Tailwind CSS
* React Router

### **Backend**

* Node.js
* Express
* TypeScript
* JWT Authentication
* Nodemailer (Email service)

### **Database**

* PostgreSQL
* Prisma ORM

### **AI Integration**

* Google Gemini API (optional fallback logic included)

---

## 📁 Folder Structure

```
AI_restaurant_manager/
 ├── client/        # React frontend
 ├── server/        # Node.js backend
 ├── prisma/        # Prisma schema & migrations (inside server)
 ├── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/<username>/AI_restaurant_manager.git
cd AI_restaurant_manager
```

---

## 🖥️ Frontend Setup (React)

```bash
cd client
npm install
npm run dev
```

Runs on: **[http://localhost:5173](http://localhost:5173)**

---

## 🧪 Backend Setup (Express + TypeScript)

```bash
cd server
npm install
```

### Prisma Migration

Make sure PostgreSQL is running.

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### Start Backend

```bash
npm run dev
```

Backend runs on: **[http://localhost:4000](http://localhost:4000)**

---

## 🔑 Environment Variables

Create `/server/.env`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5433/ai_restaurant_manager?schema=public"
JWT_SECRET="your_jwt_secret"

# Email (Nodemailer - Gmail SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your_email@gmail.com"
SMTP_PASS="your_app_password"

# Gemini AI (optional)
GEMINI_API_KEY=""
```

---

## 🧠 Optional: Enable AI Table Suggestion

Add your **Gemini API key** in `.env`:

```
GEMINI_API_KEY="your_key_here"
```

If empty → app uses a deterministic fallback logic.

---

## 📌 Core Endpoints (Simplified)

### **Public**

| Method | Endpoint            | Description      |
| ------ | ------------------- | ---------------- |
| POST   | `/api/bookings`     | Create a booking |
| GET    | `/api/bookings/:id` | Booking status   |
| GET    | `/api/health`       | Health check     |

### **Staff**

| Method | Endpoint                  | Description            |
| ------ | ------------------------- | ---------------------- |
| POST   | `/api/auth/login`         | Staff login            |
| GET    | `/api/staff/bookings`     | Get all bookings       |
| GET    | `/api/staff/tables`       | Get tables             |
| PATCH  | `/api/tables/:id/status`  | Update table status    |
| PATCH  | `/api/staff/bookings/:id` | Assign table / confirm |
| POST   | `/api/staff/ai/suggest`   | AI table suggestion    |

✅ A cleaner minimal version
Just tell me!
