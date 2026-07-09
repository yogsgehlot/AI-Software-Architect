# 🏗️ AI Software Architect

> AI-powered Software Architecture Generation Platform built with **FastAPI**, **LangGraph**, **Google Gemini**, **RAG**, **FAISS**, and **Next.js**.

---

# Project Status

**Status:** ⏸️ Development Paused

This project has been **temporarily postponed** due to a change in priorities and project commitments.

The core backend architecture and AI workflow have been completed, while frontend integration is partially completed. Development may continue in the future.

---

# Overview

AI Software Architect is an intelligent platform that transforms natural language software requirements into complete software architecture documentation.

The system uses multiple AI agents coordinated through LangGraph to analyze requirements, design scalable architectures, generate database schemas, API contracts, engineering plans, reports, diagrams, and starter project templates.

Unlike a simple prompt-based generator, this platform follows a structured multi-agent workflow similar to how experienced software architects design enterprise systems.

---

# Features

## Authentication

- JWT Authentication
- User Registration
- Login
- Protected APIs

---

## AI Architecture Generation

- Requirement Analysis
- Architecture Design
- Database Design
- API Contract Generation
- Engineering Planning
- Roadmap Generation
- Cost Estimation
- Architecture Comparison
- Security Review
- Performance Review
- Final Architecture Review

---

## AI Conversation

- Project-specific conversations
- Persistent conversation history
- RAG-based context retrieval
- Architecture discussion
- Follow-up questions

---

## Knowledge Base

- Markdown knowledge repository
- FAISS Vector Database
- Semantic Search
- Context Retrieval

---

## Code Generation

- Template-based project generation
- Framework registry
- Export generated project
- Markdown Export
- JSON Export
- ZIP Export

---

## Project Management

- Project History
- CRUD Operations
- Download Reports
- Download Generated Projects

---

# Technology Stack

## Backend

- Python 3.12
- FastAPI
- SQLAlchemy
- SQLite / PostgreSQL
- LangGraph
- LangChain
- Google Gemini
- FAISS
- Pydantic

---

## Frontend

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Axios

---

## AI Stack

- Google Gemini
- LangGraph
- LangChain
- FAISS
- RAG
- Multi-Agent Workflow

---

# System Architecture

```
                 User
                   │
                   ▼
            Next.js Frontend
                   │
                   ▼
             FastAPI Backend
                   │
        ┌──────────┼───────────┐
        │          │           │
        ▼          ▼           ▼
   LangGraph     Database    RAG Engine
        │          │           │
        ▼          ▼           ▼
 Multiple AI    SQLAlchemy    FAISS
    Agents                     │
        │                      ▼
        └────────► Gemini ◄────┘
```

---

# AI Workflow Pipeline

```
Requirement

        │

        ▼

Requirement Analysis

        │

        ▼

Architecture Design

        │

        ▼

Database Design

        │

        ▼

API Generation

        │

        ▼

Engineering Plan

        │

        ▼

Roadmap

        │

        ▼

Cost Estimation

        │

        ▼

Architecture Reviews

        │

        ▼

Report Generation

        │

        ▼

Project Generator

        │

        ▼

Downloads
```

---

# Backend Structure

```
backend/

src/
│
├── api/
├── agents/
├── database/
│   ├── models.py
│   ├── crud.py
│   └── database.py
│
├── services/
├── prompts/
├── graph/
├── models/
├── templates/
├── exports/
├── knowledge/
├── vectorstore/
└── main.py
```

---

# Frontend Structure

```
frontend/

src/

├── app/
├── components/
├── features/
│
├── generation/
├── projects/
├── conversation/
├── dashboard/
├── downloads/
├── jobs/
│
├── hooks/
├── lib/
├── services/
├── providers/
├── store/
└── types/
```

---

# Completed Modules

## Backend

- Authentication
- Project CRUD
- Conversation APIs
- LangGraph Workflow
- Multi-Agent System
- Knowledge Base
- RAG
- FAISS
- Export Service
- Project Generator
- Template Engine
- Security Layer

---

## Frontend

- Authentication Screens
- Dashboard UI
- Generate Page
- Project Module UI
- Conversation UI
- Downloads UI
- Jobs UI
- Shared Components
- Theme Support

---

# Current Progress

| Module | Status |
|----------|---------|
| Backend | ✅ ~98% |
| AI Workflow | ✅ Complete |
| Authentication | ✅ Complete |
| RAG | ✅ Complete |
| Code Generation | ✅ Complete |
| Frontend UI | 🟡 ~60% |
| API Integration | 🟡 Partial |
| Deployment | ❌ Pending |

---

# Remaining Work

- Complete frontend API integration
- Project Details rendering
- Dashboard statistics
- Download integration
- Conversation improvements
- React Query integration
- Docker Compose
- Deployment
- CI/CD Pipeline
- Production testing

---

# Local Setup

## Backend

```bash
cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt

uvicorn src.main:app --reload
```

Backend runs at

```
http://localhost:8000
```

Swagger

```
http://localhost:8000/docs
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:3000
```

---

# Environment Variables

Backend

```
DATABASE_URL=

GOOGLE_API_KEY=

SECRET_KEY=
```

Frontend

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

# Project Highlights

- Multi-Agent AI Workflow
- AI Software Architecture Generator
- RAG-powered Conversations
- LangGraph State Machine
- Template-based Code Generation
- Enterprise Backend Architecture
- Modular Frontend Structure

---

# Why Development Was Paused

The project has been temporarily paused due to shifting priorities and ongoing commitments to other AI and software engineering projects.

The backend architecture, AI workflow, and project foundation are largely complete. The remaining work primarily involves frontend integration, testing, deployment, and production polishing.

Development is expected to resume in the future when priorities allow.

---

# Future Roadmap

- Complete frontend integration
- Streaming AI responses
- Analytics Dashboard
- Docker Deployment
- Cloud Deployment
- GitHub Actions
- Production Release

---

# License

This project is intended for educational, research, and portfolio purposes.