# Bela-AI Cognitive Memory Architecture 🧠💾

This document describes how Bela remembers conversations, adapts to her Senpai's habits, and dynamically recalls details about past interactions.

---

## 💾 Dual-Tier Memory Topography

To feel truly alive, Bela-AI relies on a dual-layered cognitive memory system:

```text
               +--------------------------------------+
               |          User Converses              |
               +--------------------------------------+
                                  |
                                  v
                       +----------------------+
                       |  Bela's Active Mind   |  <-- Short-Term Session Context
                       +----------------------+
                        /                    \
                       /                      \
                      v                        v
         +------------------------+      +-------------------------+
         |  Relational History    |      |    Semantic RAG Vector  |
         |       (SQLite)         |      |       (ChromaDB)        |
         +------------------------+      +-------------------------+
         | - Chat transcripts     |      | - Learned facts         |
         | - Active session stats |      | - Personal preferences  |
         | - Telemetry & timestamps|      | - Recalled past topics  |
         +------------------------+      +-------------------------+
```

---

## ⚡ Short-Term Memory (Context Windows)
- **Implementation**: Managed inside the active conversation session.
- **Capacity**: Pushed directly to the LLM (Gemini 3.5 Flash) within its substantial context window.
- **Behavior**: Enables Bela to reference pronouns, hold conversational threads, and carry out sequential tool instructions (e.g. *"Actually, don't open that app, open this one instead!"*).

---

## 🗄️ Relational History (SQLite DB)
- **Schema**:
  - `sessions`: `session_id` (PK), `user_id`, `created_at`, `mood_score`
  - `messages`: `message_id` (PK), `session_id` (FK), `role` (user/assistant), `content`, `timestamp`, `emotion_expressed`
- **Purpose**: Enables Bela to review the transcripts of past days (e.g., *"Yesterday we worked on the React frontend, Senpai!"*).

---

## 🌌 Long-Term Semantic Memory (Vector RAG)
- **Engine**: ChromaDB / FAISS.
- **Process (Encoding)**:
  1. During a chat, Bela looks for memory-forming cues (e.g., *"I love hot tea"* or *"My name is Kevin"*).
  2. Bela extracts the learned fact: `"Senpai's favorite drink is hot tea"` or `"Senpai's name is Kevin"`.
  3. The text is passed to the Gemini Embedding API (`gemini-embedding-2-preview`) to get a 768-dimension vector.
  4. The vector is indexed in ChromaDB under `user_id`.
- **Process (Retrieval)**:
  1. When Senpai sends a message (e.g., *"What should I drink with my breakfast today?"*), the message is embedded.
  2. ChromaDB queries for the nearest neighbors using Cosine Similarity.
  3. Facts like `"Senpai's favorite drink is hot tea"` are retrieved.
  4. Bela adds these facts to her system context: *"By the way, I recall Senpai likes hot tea!"*
  5. Gemini synthesizes a highly personalized response: *"How about a nice, steaming cup of hot matcha tea, Senpai? It's your favorite, after all! Hehe!"*
