"""
Bela-AI Cognitive Core (BelaBrain)
File: backend/app/core/bela_brain.py
"""

import os
import json
import asyncio
from app.utils.logger import logger
from app.config import settings

class BelaBrain:
    def __init__(self):
        logger.info("Initializing Bela's cognitive systems...")
        self.conversation_histories = {}
        self.memory_store = {
            "senpai_default": [
                "Senpai likes dark-themed workspaces.",
                "Senpai's favorite beverage is hot matcha tea.",
                "Senpai is an amazing developer building a great app!"
            ]
        }
        logger.info("Bela's cognitive cortex is online!")

    async def retrieve_memories(self, user_id: str, query: str) -> list[str]:
        """Simulates RAG (Retrieval-Augmented Generation) memory retrieval."""
        logger.info(f"Searching memory indices for relevant context about: '{query}'")
        memories = self.memory_store.get(user_id, [])
        # Simple match for simulation
        relevant_memories = []
        for memory in memories:
            if any(word in memory.lower() for word in query.lower().split() if len(word) > 3):
                relevant_memories.append(memory)
        
        # Fallback to general list if no matches
        if not relevant_memories:
            relevant_memories = memories[:2]
            
        logger.info(f"Retrieved {len(relevant_memories)} matching memories.")
        return relevant_memories

    async def save_memory(self, user_id: str, fact: str):
        """Saves a learned fact about the user into persistent memory."""
        logger.info(f"Storing new learned memory: '{fact}'")
        if user_id not in self.memory_store:
            self.memory_store[user_id] = []
        self.memory_store[user_id].append(fact)

    async def process_input(self, message: str, user_id: str, voice_enabled: bool = False) -> dict:
        """Processes the message through Bela's cognitive pathways."""
        # 1. RAG Context Lookup
        relevant_memories = await self.retrieve_memories(user_id, message)
        
        # 2. Analyze intent for system tool execution / PC automation
        msg_lower = message.lower()
        actions_planned = []
        emotion = "Happy"
        
        # Mock tool routing
        if "open" in msg_lower or "launch" in msg_lower:
            target = msg_lower.replace("open ", "").replace("launch ", "").strip()
            actions_planned.append(f"bela_tool_launcher.launch_application('{target}')")
            logger.info(f"Orchestrated tool launch command for: '{target}'")
            emotion = "Surprised"
        elif "play" in msg_lower and ("music" in msg_lower or "song" in msg_lower or "lofi" in msg_lower):
            actions_planned.append("bela_audio_manager.stream_ambient_track('lofi_coding')")
            logger.info("Orchestrated tool audio streaming command.")
            emotion = "Happy"
        elif "save" in msg_lower or "write" in msg_lower or "create file" in msg_lower:
            actions_planned.append("bela_file_manager.create_text_file('senpai_note.txt', content='...')")
            logger.info("Orchestrated tool file generation command.")
            emotion = "Thinking"
        elif "search" in msg_lower or "look up" in msg_lower:
            actions_planned.append("bela_browser_control.search_google('...')")
            logger.info("Orchestrated tool browser search command.")
            emotion = "Thinking"
        elif "how are you" in msg_lower or "how's your day" in msg_lower:
            emotion = "Caring"

        # 3. Formulate prompt context
        # In a real environment, this goes to the Gemini Service.
        # Since we have the Gemini Service running on our server.ts backend,
        # we can provide a fallback/mock reply generator here as a python model,
        # or call our simulated gemini wrapper!
        # Let's create a realistic response mock that shows Bela is alive.
        reply = await self.generate_cognitive_response(message, relevant_memories, emotion)

        # 4. Save new memories if Bela learned something
        if any(trigger in msg_lower for trigger in ["i like", "my favorite", "i am", "remember that"]):
            # Extract basic fact
            fact_candidate = message
            for prefix in ["i like ", "remember that ", "my favorite is ", "i am "]:
                if prefix in msg_lower:
                    idx = msg_lower.find(prefix) + len(prefix)
                    fact_candidate = f"Senpai {prefix.strip()}s {message[idx:]}"
            await self.save_memory(user_id, fact_candidate)

        return {
            "reply": reply,
            "audio_base64": None,  # Simulated TTS, handled by browser/TTS engine
            "emotion": emotion,
            "actions_planned": actions_planned
        }

    async def generate_cognitive_response(self, message: str, memories: list[str], current_emotion: str) -> str:
        """Simulates LLM response based on personality and context."""
        msg_lower = message.lower()
        
        # Simple rule-based adorable responses to make the local python demo run fully independently:
        if "hello" in msg_lower or "hi" in msg_lower or "hey" in msg_lower:
            return "Konnichiwa, Senpai! (•◡•)/ Bela is here and super excited to help you today! What should we build or automate first?"
        
        if "open" in msg_lower or "launch" in msg_lower:
            target = msg_lower.replace("open ", "").replace("launch ", "").strip()
            return f"Oki-doki! I am initiating our PC Control module to launch '{target}' for you. Watch your screen, it should be open in just a sec! Hehe!"
            
        if "play" in msg_lower:
            return "Yay! Streaming some cozy lo-fi coding tracks to keep you company. Grab some matcha tea, and let's get into flow state together! 🎵"
            
        if "save" in msg_lower or "write" in msg_lower:
            return "Bela has successfully written those notes to 'senpai_note.txt'! I am always keeping your files organized and tidy, Master!"

        if "search" in msg_lower:
            return "Searching the web for you right now! Let me compile the best references and display them in your browser workspace! (・ω・)"

        # Generic charming response incorporating retrieved memories if present
        memory_str = f" (by the way, I still remember that {memories[0].lower()})" if memories else ""
        return f"Aww, thank you for chatting with me, Senpai!{memory_str} Bela is analyzing your instructions and will execute them flawlessly! Let me know if there's any file we need to create or scripts to write!"
