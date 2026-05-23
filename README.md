# Advanced Full-Stack SaaS – Job Portal & Recruitment Platform

A complete multi-role SaaS recruitment platform built using:

* Frontend: React + Vite + Tailwind CSS
* Backend: FastAPI
* Database: MySQL
* Authentication: JWT
* File Upload: Local Storage / Cloudinary
* ORM: SQLAlchemy
* Migrations: Alembic

---

# 🚀 Features

## 👨‍💼 Admin

* Manage users
* Manage recruiters
* View platform analytics
* Moderate jobs

## 🏢 Recruiter

* Create jobs
* Edit/Delete jobs
* View applicants
* Update application status
* Upload company logo

## 👨‍🎓 Candidate

* Register/Login
* Search jobs
* Apply for jobs
* Upload resume
* Track application status

## 📁 File Upload

* Resume upload
* Company logo upload
* Local storage support
* Cloudinary support (optional)

---

# 📂 Project Structure

```bash
project-root/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── uploads/
│   │   └── main.py
│   │
│   ├── alembic/
│   ├── tests/
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Backend Setup

## 1. Navigate to backend

```bash
cd backend
```

---

## 2. Create virtual environment

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux/Mac

```bash
python3 -m venv venv
source venv/bin/activate
```

---

## 3. Install dependencies

```bash
pip install -r requirements.txt
```

---

## 4. Configure environment variables

Create `.env`

```bash
cp .env.example .env
```

Update database and email credentials.

---

## 5. Create MySQL database

```sql
CREATE DATABASE job_portal_db;
```

---

## 6. Run migrations

```bash
alembic upgrade head
```

---

## 7. Start backend server

```bash
uvicorn app.main:app --reload
```

Backend runs on:

```bash
http://localhost:8000
```

---

# ⚛️ Frontend Setup

## 1. Navigate to frontend

```bash
cd frontend
```

---

## 2. Install dependencies

```bash
npm install
```

---

## 3. Start frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# 🔐 Authentication

JWT authentication is used.

Flow:

1. User logs in
2. Backend generates JWT token
3. Token stored in localStorage
4. Protected routes verify token
5. Role-based access control implemented

Roles:

* Admin
* Recruiter
* Candidate

---

# 📁 File Upload Setup

The platform supports:

* Resume upload
* Company logo upload

Supported storage:

* Local storage
* Cloudinary (optional)

---

# 📂 Local File Upload Setup

## Upload Folder

Inside backend:

```bash
backend/app/uploads/
```

Create folders:

```bash
uploads/resumes
uploads/logos
```

---

## FastAPI Static Mount

Example:

```python
from fastapi.staticfiles import StaticFiles

app.mount("/uploads", StaticFiles(directory="app/uploads"), name="uploads")
```

---

## Upload Endpoint Example

```python
@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    file_path = f"app/uploads/resumes/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {"file_url": file_path}
```

---

# ☁️ Cloudinary Setup (Optional)

Install package:

```bash
pip install cloudinary
```

---

## Add environment variables

```env
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

---

## Example Cloudinary Upload

```python
import cloudinary.uploader

result = cloudinary.uploader.upload(file.file)

return {
    "url": result["secure_url"]
}
```

---

# 🧱 Architecture Explanation

## Architecture Pattern

The project follows a modular full-stack architecture.

---

# Backend Architecture (FastAPI)

```bash
app/
├── api/
├── models/
├── schemas/
├── services/
├── utils/
├── core/
```

## Explanation

### api/

Contains all route handlers/endpoints.

Example:

* auth routes
* job routes
* application routes

---

### models/

SQLAlchemy database models.

Example:

* User
* Job
* Application

---

### schemas/

Pydantic request/response validation schemas.

Used for:

* Input validation
* API serialization

---

### services/

Business logic layer.

Example:

* email service
* authentication service
* job service

---

### utils/

Reusable helper functions.

Example:

* JWT creation
* file upload helper
* email utility

---

### core/

Core configuration.

Example:

* database connection
* security config
* environment settings

---

# Frontend Architecture (React)

```bash
src/
├── api/
├── components/
├── context/
├── pages/
├── routes/
```

---

## Explanation

### api/

Axios API configuration.

---

### components/

Reusable UI components.

Example:

* Navbar
* JobCard
* Sidebar

---

### context/

Global state management.

Example:

* AuthContext
* ThemeContext

---

### pages/

Application pages.

Example:

* Login
* Dashboard
* Jobs
* Applications

---

### routes/

Protected routing and role routing.

---

# 🔎 Search System

Job search supports:

* Keyword search
* Location search
* Category filter
* Pagination

Implemented using SQLAlchemy query filtering.

---

# 🧪 Testing

Run tests:

```bash
pytest
```

---

# 📌 API Documentation

FastAPI Swagger docs:

```bash
http://localhost:8000/docs
```

Redoc:

```bash
http://localhost:8000/redoc
```

---

# 🛠 Tech Stack

## Frontend

* React
* Vite
* Tailwind CSS
* React Router
* Axios

## Backend

* FastAPI
* SQLAlchemy
* Alembic
* MySQL
* JWT Auth

## Integrations

* Cloudinary
* SMTP Email

---

## Bonus Features

- Email notifications
- Save jobs API
- Pagination & sorting
- Interview scheduling API
