"""
Bela-AI Gemini Integration Service
File: backend/app/services/gemini_service.py
"""

import os
from google import genai
from google.genai import types
from app.config import settings
from app.utils.logger import logger

class GeminiService:
    def __init__(self):
        logger.info("Initializing Google GenAI SDK connection on the backend...")
        self.api_key = settings.GEMINI_API_KEY or os.getenv("GEMINI_API_KEY")
        
        if not self.api_key:
            logger.warning("GEMINI_API_KEY not found in settings or environment! Bela will operate in simulation mode.")
            self.client = None
        else:
            try:
                # Initialize the official google-genai Client
                self.client = genai.Client(api_key=self.api_key)
                logger.info("Successfully connected to Gemini API Gateway.")
            except Exception as e:
                logger.error(f"Failed to initialize google-genai client: {e}")
                self.client = None

    async def generate_response(self, prompt: str, system_instruction: str, history: list = None) -> str:
        """Sends a text-generation request to gemini-3.5-flash with custom personality constraints."""
        if not self.client:
            logger.warning("Gemini Service is offline (missing credentials). Mocking response.")
            return "Master, I couldn't reach the stars! Please make sure your GEMINI_API_KEY is configured in my settings!"

        try:
            # Prepare contents with simple conversation formatting
            contents_payload = []
            if history:
                for h in history:
                    role = "model" if h.get("role") == "model" or h.get("role") == "assistant" else "user"
                    contents_payload.append(types.Content(
                        role=role,
                        parts=[types.Part.from_text(text=h.get("text", ""))]
                    ))
            
            # Add user current message
            contents_payload.append(types.Content(
                role="user",
                parts=[types.Part.from_text(text=prompt)]
            ))

            # Generate content using official client
            response = self.client.models.generate_content(
                model='gemini-3.5-flash',
                contents=contents_payload,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    temperature=0.8,
                )
            )
            
            return response.text
        except Exception as e:
            logger.error(f"Gemini API invocation failed: {e}", exc_info=True)
            return "Bela's cognitive link failed! I had a tiny head-scratching error, let's try again, Senpai!"
