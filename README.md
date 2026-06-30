# Bela-AI: Cute Anime Girl AI Voice Assistant & Automation Partner 🌸

Bela-AI is a next-generation, voice-enabled personal AI assistant designed with a cute anime personality, a modular reasoning brain, long-term semantic memory, and system-level computer control capabilities. 

Built using a highly optimized, full-stack architecture, Bela combines **FastAPI (Python)** for its heavy AI reasoning, planning, memory indexing, and OS-level system automation tools, with **React + TypeScript + Tailwind CSS** for a highly responsive, charming visual interface with rich animations.

---

## 🏗️ Repository Architecture & Directory Layout

The codebase is organized into highly specialized, isolated modules following production-grade software design patterns:

```text
Bela-AI/
├── README.md                 # Main project instructions and guides
├── .gitignore                # Target-specific exclusions for Git
├── docker-compose.yml        # Orchestration for FastAPI, React, and Vector DB
├── requirements.txt          # Core Python dependencies
│
├── docs/                     # Comprehensive architectural documentation
│   ├── architecture.md       # High-level component relationship
│   ├── api_design.md         # FastAPI endpoints and contract details
│   ├── memory_system.md      # Dual-layer memory (SQLite + ChromaDB/Vector)
│   └── roadmap.md            # Planned upgrades and features
│
├── backend/app/              # Core FastAPI backend service
│   ├── main.py               # Application entry point
│   ├── config.py             # App environment variables & settings
│   ├── api/                  # API endpoints and routers
│   ├── core/                 # Bela's Brain, Task Planner, Prompt Engine
│   ├── services/             # Integrations (Gemini SDK, TTS, STT, System)
│   ├── memory/               # SQLite and Vector database connectors
│   ├── tools/                # OS automation tools (PC control, files, web browser)
│   └── utils/                # Loggers, helpers, and security
│
├── frontend/                 # React UI + TS + Tailwind Client
│   ├── src/                  # Components, pages, state store, & sound services
│   └── package.json          # Node dependencies & Vite config
│
├── ai/                       # AI Prompt & Model wrapper modules
│   ├── prompts/              # System prompts & personality definitions
│   ├── models/               # LLM integrations (Gemini, local fallback)
│   └── reasoning/            # Context building, goal managing, and planning
│
├── voice/                    # Audio input/output pipeline (STT, TTS, Wake Word)
├── memory/                   # Autonomous memory processing & embedding logic
├── automation/               # Keyboard, mouse, app launchers, and macro managers
├── integrations/             # Google Suite, WhatsApp, Browser automation
└── deployment/               # Deployment configurations (Dockerfiles, shell scripts)
```

---

## 🚀 Key Features

- **Charming Anime Personality**: Styled to act like a loyal, sweet, and highly energetic assistant.
- **Vocal Engagement**: High-quality local or server-side text-to-speech (TTS) combined with responsive speech-to-text (STT) parsing.
- **Hierarchical Planning**: When asked complex requests (e.g. *"Find the latest tech news, save it to a text file, and play some lo-fi"*) Bela's Planner breaks it down, generates code, and runs steps sequentially.
- **Persistent Cognitive Memory**: Utilizes dual-layered memory:
  - **Short-Term Context**: Preserved dynamically in active chat sessions.
  - **Long-Term Semantic Memory**: Vector database stores facts about you, your preferences, and past conversations, dynamically retrieved via RAG.
- **Local PC Automation**: Safely launches apps, handles screen-reading, takes notes, manages files, and searches the web.

---

## 🛠️ Quick Start

### 1. Prerequisites
- Python 3.10+
- Node.js 18+ (for frontend development)
- A Gemini API Key (set as an environment variable `GEMINI_API_KEY`)

### 2. Local Setup

#### Backend Setup
```bash
# Navigate to the backend folder
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate

# Install dependencies
pip install -r ../requirements.txt

# Start the FastAPI server
uvicorn app.main:app --reload --port 8000
```

#### Frontend Setup
```bash
# Navigate to frontend folder
cd frontend

# Install packages
npm install

# Run the dev server
npm run dev
```

### 3. Running with Docker Compose
If you prefer running the entire containerized architecture with Docker, simply run:
```bash
docker-compose up --build
```
This boots up the FastAPI backend on port `8000`, the React client on port `3000`, and a local ChromaDB instance on port `8000` for semantic embeddings.

---

## 💬 Conversation Styling & System prompts
Bela's core behavior is defined in `ai/prompts/personality_bela.txt`. It governs her language choices, high-pitched vocal cadence, and cheerful attitude, ensuring a heartwarming and responsive user experience.

---

## 📄 License
This project is licensed under the Apache-2.0 License. See the LICENSE file for details.
