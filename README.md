# Finance Dashboard Backend

## 🚀 Overview
This project is a full-stack finance dashboard system with role-based access control. It allows users to manage financial records and view analytics such as income, expenses, and balance.

---

## 🛠 Tech Stack
- Frontend: React
- Backend: Node.js + Express
- Database: MongoDB
- Authentication: JWT

---

## 👥 User Roles
- Viewer → Can view dashboard
- Analyst → Can create and update records
- Admin → Full access (create, update, delete)

---

## 📊 Features
- User authentication (JWT)
- Role-based access control
- Create, read, update, delete financial records
- Dashboard summary (income, expenses, balance)
- Category-wise totals
- Recent transactions
- Filtering records

---

## 🔐 Access Control
Role-based access control is implemented using middleware to restrict API access based on user roles.

---

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Records
- GET /api/records
- POST /api/records
- PUT /api/records/:id
- DELETE /api/records/:id

### Dashboard
- GET /api/dashboard
- GET /api/dashboard/categories
- GET /api/dashboard/recent

 ---

 ## Setup Instructions

1. Clone repo
2. Install dependencies:
   npm install

3. Create .env file:
   PORT=5000
   MONGO_URI=your_mongodb_url
   JWT_SECRET=your_secret

4. Run backend:
   npm run dev

5. Run frontend:
   cd finance-frontend
   npm start

---

## Access Control

- Viewer → Only dashboard access
- Analyst → Can read and create records
- Admin → Full access (CRUD + user management)

---

## Access Control

- Viewer → Only dashboard access
- Analyst → Can read and create records
- Admin → Full access (CRUD + user management)

---

## Validation & Error Handling

- Amount must be positive
- Required fields validated
- Proper HTTP status codes used (400, 401, 500)

---

## ⚙️ How to Run

### Backend
```bash
cd finance-backend
npm install
npm run dev
