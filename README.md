# 🏗️ AI-Powered Software Architect (LangGraph Multi-Agent RAG)

An enterprise-grade, multi-agent platform that transforms natural language software requirements into complete, production-ready system architecture specifications. Using specialized AI agents coordinated through a LangGraph state machine, the system dynamically analyzes requirements, drafts module designs, designs relational database schemas, models API contracts, generates project roadmaps, and packages complete downloadable codebase templates.

This project showcases production-ready Generative AI engineering, combining RAG-augmented agent networks with low-latency job queues, secure JWT session management, and robust modular API endpoints.

---

## 📌 Business Problem

Translating vague or high-level business requirements into detailed, technically sound software architecture blueprints is a time-consuming bottleneck in software development. 

Sifting through engineering manuals, designing database schemas, modeling REST APIs, writing technical specifications, and generating project boilerplates manually takes days and is highly prone to design inconsistencies. This project automates the entire system architecture design process, ensuring teams get comprehensive, grounded technical specifications backed by exact architectural manuals and contextually relevant best practices in minutes.

---

## 🎯 Project Objectives

* Ingest natural language business prompts and analyze core functional scopes.
* Coordinate a network of specialized AI agents (Requirements, Architecture, Database, API, and Roadmap) using LangGraph.
* Store and retrieve architectural design patterns from a local FAISS vector database using dense embedding pipelines (RAG).
* Design robust relational database schemas complete with indexes, relational mappings, caching strategy recommendations, and table partitions.
* Model complete API contracts detailing request payloads, response bodies, and REST endpoints.
* Generate Agile-ready epics backlogs, sprint timeline estimates, and infrastructure cost estimates.
* Deliver an interactive, stateful chat room interface for post-generation design discussions.
* Expose modular, secure endpoints guarded by layout-level JWT validation middleware via a FastAPI backend.
* Provide an elegant dashboard UI built with Next.js 15, Tailwind CSS, and shadcn/ui.

---

## 🏗️ Project Architecture

```text
                     Requirements Input
                             │
                             ▼
                    FastAPI REST Gateway
                             │
                             ▼
               FastAPI BackgroundTasks Queue
                             │
                             ▼
              LangGraph Multi-Agent Pipeline
                             │
         ┌───────────────────┼───────────────────┐
         ▼                   ▼                   ▼
  Ingest & Scope     Architecture Design  Database Schema
 (RequirementAgent)  (ArchitectureAgent)  (DatabaseAgent)
         │                   │                   │
         ▼                   ▼                   ▼
    API Design       Engineering Roadmap   Report Generator
 (APIContractAgent)    (RoadmapAgent)      (ReportService)
         │                   │                   │
         └───────────────────┼───────────────────┘
                             │
                             ▼
                      Local LLM / Cloud NIM
                              ▲
                             │ (Semantic Context)
                      FAISS RAG Engine
                             ▲
                             │ (User Chat Query)
                     Next.js 15 Chat UI
```

---

## 📂 Project Structure

```text
AI-Software-Architect/
│
├── backend/
│   ├── src/
│   │   ├── api/                 # FastAPI routes & token validation
│   │   ├── agents/              # Specialized LangChain agent prompts & classes
│   │   ├── database/            # SQLAlchemy models, migrations, & CRUD operations
│   │   ├── services/            # NVIDIA NIM API calls, RAG pipelines, & document exporters
│   │   ├── workflows/           # LangGraph state machine configuration
│   │   └── main.py              # Backend entry point
│   ├── requirements.txt         # Backend Python packages
│   └── .env                     # Backend local secrets store
│
├── frontend/
│   ├── src/
│   │   ├── app/                 # Next.js 15 App Router pages & Auth layout guards
│   │   ├── components/          # AppShell, UserMenu, loaders, & shadcn components
│   │   ├── features/            # Feature states (generation forms, project tabs, chat rooms)
│   │   ├── lib/                 # Axios interceptors, storage tokens, & path constants
│   │   ├── services/            # Global API client wrappers (projects, auth, chats)
│   │   └── types/               # TypeScript interfaces
│   ├── package.json             # Frontend NPM packages
│   └── .env.local               # Frontend API URL configuration
│
├── docker-compose.yml           # Monolithic docker deployment specification
└── README.md                    # Project documentation
```

---

## ⚙️ Technologies Used

### Frontend Interface
* Next.js 15 (App Router)
* React 19
* Tailwind CSS
* shadcn/ui
* Axios & react-markdown

### Backend Framework
* Python 3.12
* FastAPI & Uvicorn
* SQLAlchemy (SQLite / PostgreSQL)

### Generative AI & Orchestration
* Local LLMs via **Ollama** (recommended: `llama3.2` 3B or `qwen2.5-coder:3b` for fast execution)
* Cloud LLMs via **NVIDIA NIM API** (Llama 3.3 70B Instruct)
* LangGraph (State machine workflows)
* LangChain & Pydantic (Structured output generation)

### Vector Database & RAG
* FAISS (Facebook AI Similarity Search)
* HuggingFace Embeddings

---

## 🚀 Installation & Setup

### Prerequisites
* **Python 3.12+**
* **Node.js 18+** & npm
* **Ollama** (for local model execution) OR an **NVIDIA NIM API Key** (for cloud execution)

---

### Step 1: Set Up Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   # Windows:
   python -m venv venv
   .\venv\Scripts\activate

   # macOS/Linux:
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file inside the root directory of the workspace:
   ```env
   # Choose LLM Provider: 'ollama' or 'nvidia'
   LLM_PROVIDER=ollama
   OLLAMA_BASE_URL=http://localhost:11434/v1
   LLM_MODEL=llama3.2

   # NVIDIA NIM API Key (needed if LLM_PROVIDER=nvidia)
   NVIDIA_API_KEY=your_nvidia_api_key_here

   # Security Settings
   JWT_SECRET_KEY=YogeshGehlot_AI_Software_Architect
   JWT_ALGORITHM=HS256
   JWT_ACCESS_TOKEN_EXPIRE_MINUTES=60
   ```
5. Run the FastAPI development server:
   ```bash
   uvicorn src.main:app --reload
   ```
   * Backend Gateway: `http://localhost:8000`
   * Interactive Swagger Documentation: `http://localhost:8000/docs`

---

### Step 2: Set Up Frontend

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Create a `.env.local` file inside the frontend folder:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
   ```
4. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   * Open your browser and navigate to `http://localhost:3000`.

---

## 📮 Key API Specifications

### `POST /generate-system`
* **Purpose**: Kick off the asynchronous multi-agent system generator.
* **Payload**: `{ "requirement": "Prompt text" }`
* **Response**: Returns a `job_id` instantly.
  ```json
  {
    "success": true,
    "message": "Generation started. Poll /jobs/{job_id} for progress.",
    "data": {
      "job_id": 25,
      "status": "processing"
    }
  }
  ```

### `GET /jobs/{job_id}`
* **Purpose**: Poll the progress of the background execution queue.
* **Response**:
  ```json
  {
    "success": true,
    "data": {
      "id": 25,
      "status": "COMPLETED",
      "progress": 100,
      "current_step": "Complete",
      "project_id": 12
    }
  }
  ```

---

## 📈 Resume Highlights

* **Production-Grade Agentic Systems:** Built a production-grade multi-agent architecture utilizing LangGraph to coordinate specialized AI agents under structured engineering pipelines.
* **Asynchronous Jobs Pipeline:** Designed low-latency asynchronous background generation pipelines using FastAPI `BackgroundTasks` to handle heavy multi-minute LLM computations without request timeouts.
* **Complex Data Modeling:** Engineered agents with strict Pydantic parsing schemas to dynamically design complex tabular structures, REST interfaces, and epic timelines.
* **Full-Stack Security Guards:** Secured access across frontend and backend services by implementing custom JWT authentication middlewares, token storage wrappers, and layout-level route verification guards.
* **Dynamic PDF/DOCX Exporters:** Engineered document export microservices producing clean Markdown specs, ZIP archives, editable DOCX records, and formatted PDF summaries on demand.

---

## 💼 Author

**Yogesh Gehlot** 

*AI/ML Engineer | Backend Developer*

### Connect With Me

* **GitHub:** [github.com/yogsgehlot](https://github.com/yogsgehlot)
* **LinkedIn:** [linkedin.com/in/yogsgehlot](https://linkedin.com/in/yogsgehlot)
* **X (Twitter):** [x.com/yogsgehlot](https://x.com/yogsgehlot)

---

## 📄 License

This repository is distributed under the terms of the MIT License. Feel free to use it for educational, commercial, or portfolio development purposes.