# ⚡ Loop — Multi-Model AI Orchestration Engine

A high-performance full-stack web platform designed to sequence and orchestrate multi-model AI workflows dynamically.

---

## 🏗️ Project Architecture

```
Project-Loop.E/
├── 📂 backend/         # Python FastAPI server (Execution engine & model orchestration)
│   ├── main.py        # API routes & async model processing pipeline
│   ├── requirements.txt # Python dependencies
│   └── .gitignore     # Backend ignore rules
│
├── 📂 frontend/        # Next.js 16 (React 19, Tailwind CSS v4, TypeScript)
│   ├── src/           # Application components, hooks, & pages
│   ├── public/        # Static assets
│   ├── package.json   # Dependencies & scripts
│   └── next.config.ts # Next.js configuration
│
├── .gitignore         # Monorepo root ignore rules
└── README.md          # Project documentation & recruiter overview
```

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS v4
- **Backend**: Python 3.11, FastAPI, Uvicorn, Asyncio
- **Deployment**: Vercel (Frontend), Render / Railway (Backend), WHC Custom Subdomain (`loop.hadee.ca`)

---

## 🚀 Quick Start Guide

### 1. Run the Backend API
```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
> **Backend API Docs**: Open [http://localhost:8000/docs](http://localhost:8000/docs)

### 2. Run the Frontend Client
```bash
cd frontend
npm install
npm run dev
```
> **Frontend App**: Open [http://localhost:3000](http://localhost:3000)

---

## 💼 Recruiter Overview

This project highlights senior-level software engineering practices:
- Clean **Monorepo architecture** separating frontend client concerns from backend asynchronous execution.
- **FastAPI Async Pipeline** simulating concurrent model inference delays with CORS compliance.
- **Modern Next.js 16 & React 19** UI with responsive styling and state management.
