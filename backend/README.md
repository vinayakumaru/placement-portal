# 🚀 Placement Portal - Backend

> Express.js REST API with SQLite database for the Placement Portal application.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running the Server](#-running-the-server)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Project Structure](#-project-structure)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 User Authentication | Register and login functionality |
| 👨‍🎓 Student Registration | Email validation for college domain |
| 🏢 Company Registration | Separate validation for company emails |
| 💾 SQLite Database | Lightweight, file-based database |
| 🌐 CORS Enabled | Cross-origin requests supported |

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white) | Runtime Environment |
| ![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white) | Web Framework |
| ![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat&logo=sqlite&logoColor=white) | Database |

---

## 📌 Prerequisites

Before you begin, ensure you have the following installed:

- ✅ **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- ✅ **npm** (comes with Node.js)

Check your installation:

```bash
node --version
npm --version
```

---

## ⚙️ Installation

### 1️⃣ Clone the repository (if not already done)

```bash
git clone <repository-url>
cd "placement portal/backend"
```

### 2️⃣ Install dependencies

```bash
npm install
```

This will install:
- 📦 `express` - Fast, minimalist web framework
- 📦 `cors` - Cross-Origin Resource Sharing middleware
- 📦 `sqlite3` - SQLite3 bindings for Node.js

---

## 🏃 Running the Server

### Development Mode

```bash
node server.js
```

The server will start on **http://localhost:5000**

### ✅ Verify Server is Running

Open your browser or use curl:

```bash
curl http://localhost:5000
```

Expected response: `Backend running with SQLite`

---

## 📡 API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `GET` | `/` | Health check | - |
| `POST` | `/register` | Register new user | `{ name, email, password, role }` |
| `POST` | `/login` | User login | `{ email, password }` |

### 📝 Request Examples

#### Register a Student

```json
POST /register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@college.edu",
  "password": "securepassword",
  "role": "student"
}
```

#### Register a Company

```json
POST /register
Content-Type: application/json

{
  "name": "Tech Corp",
  "email": "hr@techcorp.com",
  "password": "companypass",
  "role": "company"
}
```

#### Login

```json
POST /login
Content-Type: application/json

{
  "email": "john@college.edu",
  "password": "securepassword"
}
```

### 📤 Response Codes

| Code | Status | Description |
|------|--------|-------------|
| `200` | ✅ OK | Request successful |
| `400` | ⚠️ Bad Request | Validation error or user exists |
| `500` | ❌ Server Error | Internal server error |

---

## 🗄️ Database Schema

### Users Table

| Column | Type | Constraints |
|--------|------|-------------|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| `name` | TEXT | - |
| `email` | TEXT | UNIQUE |
| `password` | TEXT | - |
| `role` | TEXT | `student` or `company` |

> 📁 Database file: `users.db` (auto-created on first run)

---

## 📂 Project Structure

```
backend/
├── 📄 server.js      # Main Express application
├── 📄 db.js          # SQLite database configuration
├── 📄 package.json   # Dependencies and scripts
├── 📄 users.db       # SQLite database file
└── 📁 node_modules/  # Installed packages
```

---

## ⚠️ Important Notes

> 🎓 **Student emails** must end with `@college.edu`

> 🏢 **Company emails** must NOT end with `@college.edu`

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5000 in use | Change `PORT` in `server.js` |
| SQLite errors | Delete `users.db` and restart |
| Module not found | Run `npm install` again |

---

## 📄 License

This project is for educational purposes.

---
