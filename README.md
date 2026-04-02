# 🎓 EduManage — School Management System

A complete, modern, full-stack **School / Tuition Institute Management System** built as a production-ready SaaS product.

---

## 🚀 Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18 + Vite, Tailwind CSS v3         |
| Charts     | Recharts                                |
| Icons      | Lucide React                            |
| Routing    | React Router v6                         |
| HTTP       | Axios                                   |
| Backend    | Node.js + Express.js (MVC Architecture) |
| Database   | MongoDB + Mongoose ODM                  |
| Auth       | JWT + bcryptjs                          |
| Validation | express-validator                       |
| Security   | Helmet, CORS                            |
| Logging    | Morgan                                  |

---

## 👥 User Roles

| Role    | Access                                                            |
|---------|-------------------------------------------------------------------|
| Admin   | Full control — all modules, user management, stats & reports      |
| Teacher | Classes, attendance, exams, results, materials, timetable         |
| Student | Own attendance, results, fees, materials, timetable               |
| Parent  | Child's attendance, results, fees, upcoming exams, notifications  |

---

## 📦 Project Structure

```
school/
├── frontend/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/        # Layout, Sidebar, Topbar
│   │   ├── context/           # Auth context (JWT)
│   │   ├── pages/
│   │   │   ├── dashboards/    # Role-specific dashboards
│   │   │   ├── Login.jsx
│   │   │   ├── Students.jsx
│   │   │   ├── Teachers.jsx
│   │   │   ├── Classes.jsx
│   │   │   ├── Attendance.jsx
│   │   │   ├── Exams.jsx
│   │   │   ├── Results.jsx
│   │   │   ├── Fees.jsx
│   │   │   ├── Materials.jsx
│   │   │   ├── Timetable.jsx
│   │   │   ├── Notifications.jsx
│   │   │   └── Settings.jsx
│   │   └── utils/             # Axios instance, mock data
│   └── tailwind.config.js
│
└── backend/                   # Node.js + Express API
    ├── config/db.js           # MongoDB connection
    ├── middleware/
    │   ├── auth.js            # JWT protect + authorize
    │   └── error.js           # Global error handler
    ├── models/                # Mongoose schemas
    │   ├── User.js            # Role-based user
    │   ├── Class.js
    │   ├── Attendance.js
    │   ├── Exam.js
    │   ├── Result.js          # Auto-grading (A+…F)
    │   ├── Fee.js             # Auto status (paid/overdue)
    │   ├── Material.js
    │   └── Notification.js
    ├── routes/                # RESTful API routes
    │   ├── auth.js
    │   ├── users.js
    │   ├── classes.js
    │   ├── attendance.js
    │   ├── exams.js
    │   ├── results.js
    │   ├── fees.js
    │   ├── materials.js
    │   └── notifications.js
    ├── utils/seed.js          # Demo data seeder
    └── server.js              # Express entry point
```

---

## ⚡ Quick Start

### 1. Frontend

```bash
cd frontend
npm install
npm run dev
# Opens at http://localhost:5173
```

### 2. Backend

> Requires MongoDB running locally or a MongoDB Atlas URI.

```bash
cd backend
# Copy and configure .env
cp .env.example .env   # Set MONGO_URI, JWT_SECRET etc.

npm install
npm run dev            # Starts on http://localhost:5000

# Optional: seed demo data
npm run seed
```

### 3. Environment Variables

**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
```

**backend/.env**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/edumanage
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

---

## 🔐 Demo Login (Frontend — No Backend Required)

The frontend includes a **full demo mode** with mock data. Click any Quick Login button on the login page.

| Role    | Email                  | Password   |
|---------|------------------------|------------|
| Admin   | admin@school.edu       | password   |
| Teacher | teacher@school.edu     | password   |
| Student | student@school.edu     | password   |
| Parent  | parent@school.edu      | password   |

---

## 🌐 API Endpoints

| Method | Endpoint                       | Access          | Description            |
|--------|--------------------------------|-----------------|------------------------|
| POST   | /api/auth/login                | Public          | Login + JWT            |
| POST   | /api/auth/register             | Public          | Create account         |
| GET    | /api/auth/me                   | Protected       | Get own profile        |
| GET    | /api/users?role=student        | Admin           | List users             |
| CRUD   | /api/classes                   | Admin           | Manage classes         |
| GET    | /api/attendance                | All             | Get attendance         |
| POST   | /api/attendance/bulk           | Admin/Teacher   | Bulk mark attendance   |
| CRUD   | /api/exams                     | Admin/Teacher   | Manage exams           |
| CRUD   | /api/results                   | Admin/Teacher   | Manage results         |
| GET    | /api/fees/stats                | Admin           | Fee statistics         |
| CRUD   | /api/fees                      | Admin           | Manage fees            |
| CRUD   | /api/materials                 | Admin/Teacher   | Study materials        |
| GET    | /api/notifications             | All             | Get notifications      |
| GET    | /api/health                    | Public          | Health check           |

---

## ✨ Key Features

- ✅ Role-based dashboards (Admin, Teacher, Student, Parent)
- ✅ Interactive charts (Recharts — area, bar, radar, pie, line)
- ✅ Real-time attendance marking with bulk save
- ✅ Exam scheduling and result grading (auto A+…F)
- ✅ Fee tracking with paid/unpaid/overdue status
- ✅ Study materials upload/download
- ✅ Weekly timetable with color-coded subjects
- ✅ Notification center with mark-as-read
- ✅ Settings: profile, password, notification prefs, appearance
- ✅ Collapsible sidebar with smooth animations
- ✅ Fully responsive design
- ✅ JWT authentication with protected routes
- ✅ MVC architecture on backend
- ✅ MongoDB seed script for demo data

---

*Built with ❤️ by EduManage — 2026*
# ApexcifyTechnologys_School
# ApexcifyTechnologys_School
# ApexcifyTechnologys_School
# ApexcifyTechnologys_School
# ApexcifyTechnologys_School
# ApexcifyTechnologys_School
# ApexcifyTechnologys_School
# ApexcifyTechnologys_School
