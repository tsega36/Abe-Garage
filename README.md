# 🚗 Abe Garage – Auto Repair Shop Management System

Abe Garage is a **full-stack web application** developed to manage the operations of an auto repair shop. The system enables efficient handling of **employees, customers, repair orders, and services**, using a modern web-based architecture.

---

## 📌 Project Overview

The goal of this project is to design and implement a **scalable and maintainable full-stack system** starting from business analysis, UI/UX design, frontend implementation, backend API development, and database integration.

---

## 🛠 Technology Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Bootstrap 5
- CSS Modules

### Backend

- Node.js
- Express.js
- MySQL (via MAMP)
- JWT Authentication
- bcrypt

### Development Tools

- MAMP (Database & phpMyAdmin)
- Git & GitHub
- Postman (API testing)

---

## 📂 Project Structure

```
Abe-Garage
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── middleware
│   ├── config
│   │   └── db.js
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── styles
│   │   │   └── *.module.css
│   │   ├── context
│   │   └── App.jsx
│   ├── index.html
│   └── package.json
│
└── README.md
```

---

## ⚙️ Application Features

### 👨‍🔧 Employee Management

- Add, update, and delete employees
- Role-based access (Admin, Mechanic, Staff)

### 👥 Customer Management

- Store customer information
- Manage vehicle and service history

### 🧰 Service Management

- Define repair services
- Set pricing and descriptions

### 📦 Order Management

- Create repair orders
- Assign services and employees
- Track order status (Pending, In Progress, Completed)

### 🔐 Authentication & Authorization

- Secure login and registration
- Password hashing with bcrypt
- JWT-based protected routes

---

## 🚀 Getting Started

---

## 🔧 Backend Setup (Node.js + Express + MySQL)

### Install and Start MAMP

- Install **MAMP**
- Start **MySQL Server**
- Open **phpMyAdmin**
- Create a database named:

  ```
  abe_garage
  ```

---

### Backend Installation

```bash
cd backend
npm install
```

---

### Environment Configuration

Create a `.env` file inside the backend folder:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=abe_garage
JWT_SECRET=your_secret_key
```

_(Update DB credentials based on your MAMP configuration)_

---

### Run Backend Server

```bash
npm run dev
```

---

## 🎨 Frontend Setup (React + Vite + Bootstrap)

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

### Run Frontend Server

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🔒 Security Practices

- Password hashing using bcrypt
- JWT authentication and route protection
- Environment variables for sensitive data

---
