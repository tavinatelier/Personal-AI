# Bela-AI System Architecture 🏗️

This document describes the high-level system architecture and modular component interactions of **Bela-AI**.

---

## 🗺️ High-Level System Topography

Bela-AI uses a decoupled **Client-Server Architecture** designed to facilitate both low-latency interactions and powerful local machine control.

```text
               +------------------------------+
               |      React Web Client        |  <-- Runs in Browser (Port 3000)
               |   (Visual UI, SVG Animator,  |
               |    Audio Capturer / Player)  |
               +------------------------------+
                               ^
                               | HTTP JSON / WebSocket
                               v
               +------------------------------+
               |     FastAPI Backend Router    |  <-- Runs locally/Docker (Port 8000)
               |     (API Validation, CORS)   |
               +------------------------------+
                               |
       +-----------------------+-----------------------+
       |                       |                       |
       v                       v                       v
+---------------+       +---------------+       +---------------+
|  Bela Brain   |       | Memory Manager|       |  OS Automation|
| (Prompt Eng.  |       | (SQLite,      |       |  Sandbox      |
|  & Planner)   |       |  ChromaDB/RAG)|       |  (PyAutoGUI)  |
+---------------+       +---------------+       +---------------+
       |                       |                       |
       v                       v                       v
+---------------+       +---------------+       +---------------+
|  Gemini API   |       | Persistent    |       |  Keyboard,    |
| (3.5-flash)   |       | SQLite DB     |       |  Mouse, Apps  |
+---------------+       +---------------+       +---------------+
```

---

## 🧩 Architectural Modules

### 1. Frontend Client (React / TypeScript / Tailwind)
- **Role**: Manages the user interface, renders the interactive anime character model, and coordinates input and output hardware.
- **Visual Rendering**: Uses vector SVGs and `motion/react` for cute physical transitions (e.g. speaking, thinking, nodding).
- **Vocal Streamer**: Captures audio waveforms using the Web Audio API, and coordinates Speech Recognition (`webkitSpeechRecognition`) and custom high-pitch Speech Synthesis.

### 2. FastAPI Gateway Routing (`backend/app/api/`)
- **Role**: Validates requests, sets up security schemas, and directs input flows.
- **Endpoints**:
  - `/api/chat`: Primary cognitive pathway (handles text and speech inputs).
  - `/api/system/status`: Diagnostic health checks for individual services.
  - `/api/memory/view`: Inspects learned database memories.

### 3. Bela's Cognitive Brain (`backend/app/core/`)
- **Role**: Coordinates RAG retrieval, context parsing, and intent planning.
- **The Planner**: When given complex instructions, the planner breaks the user's text into discrete sub-goals (e.g., launching an app, writing a file) and generates executable code blocks.

### 4. Semantic Memory Manager (`backend/app/memory/` & `memory/`)
- **Role**: Implements a dual-tier persistence model:
  - **Relational Session Store (SQLite)**: Tracks chronological chat history, session timing, and telemetry.
  - **Vector Semantic Store (ChromaDB)**: Encodes conversational memories into multi-dimensional vectors using Gemini Embeddings, matching relevant past facts to current queries via Cosine Similarity.

### 5. OS Automation Sandbox (`automation/` & `backend/app/tools/`)
- **Role**: Translates Bela's planned actions into physical operations (keyboard strokes, mouse movements, program launchers, screen reading).
- **Security Guard**: Restricts automated tasks to a safe list of target applications to prevent destructive actions.
