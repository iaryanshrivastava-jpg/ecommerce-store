# 🛍 ShopEase - E-Commerce Store

A full-stack e-commerce application built with **React**, **FastAPI**, and **PostgreSQL**.

## 📁 Project Structure
```
ecommerce-store/
├── backend/        # FastAPI + PostgreSQL
└── frontend/       # React + Vite + Tailwind
```

## 🚀 Getting Started

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env      # Edit with your DB credentials
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🔑 Features
- 🛒 Product browsing with search & category filter
- 🔐 JWT Authentication (Register/Login)
- 🛍 Shopping cart with quantity management
- 📦 Order placement & order history
- 👑 Admin product management (CRUD)

## 🌐 API Docs
Visit `http://localhost:8000/docs` for interactive Swagger docs.

## 🛠 Tech Stack
| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | FastAPI, SQLAlchemy, Alembic |
| Database | PostgreSQL |
| Auth | JWT (python-jose) |
