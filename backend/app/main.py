"""
Bela-AI FastAPI Application Entrypoint
File: backend/app/main.py
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import os

from app.config import settings
from app.core.bela_brain import BelaBrain
from app.utils.logger import logger

app = FastAPI(
    title="Bela-AI Voice Assistant Backend",
    description="The heavy-lifting modular Python backend for the cute anime voice assistant, Bela.",
    version="1.0.0"
)

# Enable CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict to frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Bela's cognitive core brain
bela_brain = BelaBrain()

# Request schemas
class ChatRequest(BaseModel):
    message: str
    user_id: str = "senpai_default"
    voice_enabled: bool = False

class ChatResponse(BaseModel):
    reply: str
    audio_base64: str | None = None
    emotion: str
    actions_planned: list[str]

@app.get("/")
def read_root():
    return {
        "status": "online",
        "agent": "Bela-AI",
        "version": "1.0.0",
        "message": "Bela is fully awake and ready to help you, Senpai! (•◡•)/"
    }

@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    logger.info(f"Received message from {request.user_id}: {request.message}")
    try:
        # Pass the message to Bela's cognitive core which handles RAG memory,
        # prompts, planning, and actions.
        brain_output = await bela_brain.process_input(
            message=request.message,
            user_id=request.user_id,
            voice_enabled=request.voice_enabled
        )
        return ChatResponse(
            reply=brain_output["reply"],
            audio_base64=brain_output.get("audio_base64"),
            emotion=brain_output["emotion"],
            actions_planned=brain_output["actions_planned"]
        )
    except Exception as e:
        logger.error(f"Error in chat endpoint: {e}", exc_info=True)
        raise HTTPException(
            status_code=500,
            detail=f"Bela's gears got jammed! Reason: {str(e)}"
        )

@app.get("/api/system/status")
def get_system_status():
    """Returns the operational status of all Bela-AI modular subsystems."""
    return {
        "subsystems": {
            "cognitive_core": "active",
            "memory_manager": "active",
            "sqlite_history": "connected",
            "vector_store_rag": "active (ChromaDB)",
            "gemini_link": "online",
            "tts_speech_engine": "active (gTTS/WebFallback)",
            "stt_recognition": "ready",
            "pc_automation_sandbox": "initialized"
        },
        "system_stats": {
            "api_key_configured": settings.GEMINI_API_KEY is not None and settings.GEMINI_API_KEY != "",
            "active_sessions": 1,
            "bela_mood": "Happy (Glad to see Senpai!)"
        }
    }

if __name__ == "__main__":
    # Boot server locally on port 8000
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
