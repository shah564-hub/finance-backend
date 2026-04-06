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

## ⚙️ How to Run

### Backend
```bash
cd finance-backend
npm install
npm run dev
