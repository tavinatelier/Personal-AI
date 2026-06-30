"""
Bela-AI Configuration Loader
File: backend/app/config.py
"""

from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path
import os

class Settings(BaseSettings):
    # App General Config
    ENVIRONMENT: str = "development"
    APP_NAME: str = "Bela-AI"
    PORT: int = 8000

    # API Keys
    GEMINI_API_KEY: str | None = os.getenv("GEMINI_API_KEY", None)

    # Database Paths
    BASE_DIR: Path = Path(__file__).resolve().parent.parent
    SQLITE_DB_PATH: str = str(BASE_DIR / "data" / "bela_memory.db")
    CHROMA_PERSIST_DIR: str = str(BASE_DIR / "data" / "chroma")

    # Voice Configuration
    WAKE_WORD: str = "hey bela"
    DEFAULT_SPEECH_SPEED: float = 1.1  # slightly faster for high energy cute anime girl feel
    VOICE_PITCH_OFFSET: int = 4        # pitch adjustment index

    # Safety/Security sandbox
    ALLOW_OS_SYSTEM_COMMANDS: bool = False  # sandbox toggle

    # Pydantic Settings Config
    model_config = SettingsConfigDict(
        env_file=".env", 
        env_file_encoding="utf-8", 
        extra="ignore"
    )

settings = Settings()
