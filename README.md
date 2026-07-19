# 📝 Online Complaint Registration System

A full-stack web application that enables users to register, log in, and submit complaints online. An admin can view and manage all submitted complaints through a dedicated dashboard.

Built using **React.js** for the frontend, **Node.js + Express.js** for the backend, and **MongoDB** for database management.

---

## 🚀 Features

### 👤 User Features

- User Registration
- User Login
- Secure password hashing using **bcryptjs**
- Submit complaints
- View complaint details after submission

### 🛠️ Admin Features

- View all registered complaints
- View complaint details including:
  - Title
  - Category
  - Description
  - User Email
  - Complaint Status
  - Date of Submission

---

## 🛠️ Tech Stack

### Frontend

- React.js
- React Router DOM
- JavaScript (ES6+)
- HTML5
- CSS3
- Fetch API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- dotenv
- CORS

---

## 📁 Project Structure

```text
onlinecomplaintsystem/
│
├── client/                     # React Frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Register.jsx
│   │   ├── Login.jsx
│   │   ├── Complaint.jsx
│   │   └── ComplaintsList.jsx
│   └── package.json
│
├── server/                     # Node.js Backend
│   ├── controllers/
│   │   ├── userController.js
│   │   └── complaintController.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Complaint.js
│   │
│   ├── routes/
│   │   ├── userRoutes.js
│   │   └── complaintRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

# ⚙️ Installation & Setup

## Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB

Verify installation:

```bash
node -v
npm -v
mongosh --version
```

---

## 🔹 Backend Setup

Navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/onlineComplaintDB
PORT=5000
```

Start the backend server:

```bash
node server.js
```

Server runs at:

```text
http://localhost:5000
```

Expected output:

```text
MongoDB Connected Successfully
Server is running on port 5000
```

---

## 🔹 Frontend Setup

Open another terminal.

Navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

---

# 📌 API Documentation

## 👤 User APIs

### Register User

**POST**

```http
/api/users/register
```

Request Body

```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "password": "123456",
  "mobile": "9876543210"
}
```

Response

```json
{
  "message": "Registration Successful"
}
```

---

### Login User

**POST**

```http
/api/users/login
```

Request Body

```json
{
  "email": "john@gmail.com",
  "password": "123456"
}
```

Response

```json
{
  "message": "Login Successful"
}
```

---

## 📄 Complaint APIs

### Create Complaint

**POST**

```http
/api/complaints/create
```

Request Body

```json
{
  "title": "Road Damage",
  "category": "Road",
  "description": "Road is damaged near my area",
  "email": "john@gmail.com"
}
```

Response

```json
{
  "message": "Complaint Registered Successfully"
}
```

---

### Get All Complaints

**GET**

```http
/api/complaints/all
```

Response

```json
[
  {
    "title": "Road Damage",
    "category": "Road",
    "status": "Pending"
  }
]
```

---

# 🗄️ Database Schema

## User Collection

```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "password": "hashed_password",
  "mobile": "9876543210"
}
```

---

## Complaint Collection

```json
{
  "title": "Water Problem",
  "category": "Public Issue",
  "description": "No water supply",
  "email": "john@gmail.com",
  "status": "Pending",
  "date": "2026-01-01"
}
```

---

# 🔄 Application Flow

```text
User
   │
   ▼
React Frontend
   │
   ▼
HTTP Requests
   │
   ▼
Express.js Backend
   │
   ▼
Controllers
   │
   ▼
Mongoose Models
   │
   ▼
MongoDB Database
```

---

# 🔒 Security

Implemented features:

- Password hashing using **bcryptjs**
- Environment variables using **dotenv**
- CORS configuration
- Server-side validation

---

# 🚀 Future Improvements

- JWT Authentication
- Admin Login System
- Complaint Status Update
- Email Notifications
- Image Upload Support
- Search & Filter Complaints
- User Profile Management

---

# 👨‍💻 Author

**Anuradha Madala**

---

# 📄 License

This project is developed for **educational purposes**.

---

## 📥 Git Commands

```bash
git add README.md
git commit -m "Add project documentation"
git push origin main
```
