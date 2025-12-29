# 🎨 Placement Portal - Frontend

> A clean and responsive web interface for the Placement Portal application.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Pages Overview](#-pages-overview)
- [Configuration](#-configuration)
- [Screenshots](#-screenshots)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 Login Page | Secure user authentication |
| 📝 Registration | Role-based signup (Student/Company) |
| 🎨 Modern UI | Clean, centered form design |
| 📱 Responsive | Works on all screen sizes |
| 🖼️ Background Image | Custom branded background |

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) | Structure |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) | Styling |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) | Interactivity |

---

## 📌 Prerequisites

Before you begin, ensure you have:

- ✅ A modern web browser (Chrome, Firefox, Edge, Safari)
- ✅ Backend server running on `http://localhost:5000`
- ✅ (Optional) Live Server extension for VS Code

---

## 📂 Project Structure

```
frontend/
├── 📁 auth/
│   ├── 📄 login.html      # Login page
│   ├── 📄 register.html   # Registration page
│   └── 📄 script.js       # Auth form handler
│
├── 📁 css/
│   └── 🎨 style.css       # Global styles
│
├── 📁 images/
│   └── 🖼️ image.png       # Background image
│
├── 📁 student/            # Student dashboard (coming soon)
│
├── 📁 company/            # Company dashboard (coming soon)
│
├── 📄 script.js           # Main script
└── 📄 README.md           # This file
```

---

## 🚀 Getting Started

### Option 1: Direct Browser

1️⃣ **Ensure backend is running**
```bash
cd backend
node server.js
```

2️⃣ **Open the login page**
- Navigate to `frontend/auth/login.html`
- Double-click to open in browser

---

### Option 2: VS Code Live Server (Recommended)

1️⃣ **Install Live Server Extension**
- Open VS Code
- Go to Extensions (`Ctrl+Shift+X`)
- Search "Live Server"
- Click Install

2️⃣ **Start Live Server**
- Right-click on `login.html`
- Select "Open with Live Server"

3️⃣ **Access the app**
- Browser opens automatically at `http://127.0.0.1:5500/auth/login.html`

---

### Option 3: Python HTTP Server

```bash
cd frontend
python -m http.server 8080
```

Then open: `http://localhost:8080/auth/login.html`

---

### Option 4: Node.js HTTP Server

```bash
# Install http-server globally
npm install -g http-server

# Navigate to frontend
cd frontend

# Start server
http-server -p 8080
```

Then open: `http://localhost:8080/auth/login.html`

---

## 📄 Pages Overview

### 🔐 Login Page (`/auth/login.html`)

| Element | Description |
|---------|-------------|
| Email Input | User's registered email |
| Password Input | User's password |
| Submit Button | Sends login request to backend |
| Register Link | Redirects to registration page |

---

### 📝 Register Page (`/auth/register.html`)

| Element | Description |
|---------|-------------|
| Name Input | Full name of user |
| Email Input | Must match role requirements |
| Password Input | Secure password |
| Role Dropdown | Select Student or Company |
| Submit Button | Creates new account |
| Login Link | Redirects to login page |

---

## ⚙️ Configuration

### 🔗 Backend API URL

The frontend connects to the backend at:

```javascript
// Located in: auth/script.js
http://localhost:5000/register  // For registration
http://localhost:5000/login     // For login
```

> ⚠️ **To change the backend URL**, edit `auth/script.js`

---

## 📧 Email Requirements

| Role | Email Format | Example |
|------|--------------|---------|
| 👨‍🎓 Student | Must end with `@college.edu` | `john@college.edu` |
| 🏢 Company | Cannot end with `@college.edu` | `hr@company.com` |

---

## 🎨 Customization

### Changing Background Image

Replace `images/image.png` with your own image.

### Modifying Styles

Edit `css/style.css`:

```css
/* Change form background color */
form {
    background-color: rgb(250, 250, 241);
}

/* Change form padding */
form {
    padding: 100px;
}

/* Change form width */
form {
    width: 600px;
}
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Server not reachable" | Ensure backend is running on port 5000 |
| CORS errors | Backend should have CORS enabled (it does!) |
| Styles not loading | Check CSS file path in HTML |
| Form not submitting | Verify `script.js` is linked correctly |

---

## 🔮 Upcoming Features

- [ ] 👨‍🎓 Student Dashboard
- [ ] 🏢 Company Dashboard
- [ ] 📊 Placement Statistics
- [ ] 📄 Resume Upload
- [ ] 💼 Job Listings

---

## 📄 License

This project is for educational purposes.

---

