"""
Bela-AI V4 Memory System: Memory Scorer
Evaluates cognitive value weight scores (0.1 to 1.0) for extracted information.
"""

from typing import Dict, Any

class MemoryScorer:
    def assess_importance(self, fact_text: str, category: str) -> float:
        """
        Calculates an importance score from 0.1 (ignore) to 1.0 (critical memory).
        - Direct user instructions (like, love, prefer) are rated >= 0.8
        - Background temporal facts (dates, weather) are rated ~0.3
        - Casual conversational fillers (greetings, smiles) are rated ~0.1
        """
        text = fact_text.lower()
        
        # 1. Critical User Preferences (Gears, themes, modes)
        if "like" in text or "love" in text or "prefer" in text or "favorite" in text:
            return 0.9
        
        if "mode" in text or "theme" in text or "ui" in text:
            return 0.85

        # 2. Key Developer Projects and Roles
        if "project" in text or "build" in text or "coding" in text:
            return 0.80

        # 3. Interpersonal Friend Circles
        if "friend" in text or "relation" in text or "comrade" in text:
            return 0.70

        # 4. Routine tasks and reminders
        if "remind" in text or "schedule" in text or "todo" in text:
            return 0.50

        # 5. Low relevance conversational context
        if len(text) < 8 or "hello" in text or "hi" in text or "bela" in text:
            return 0.10

        return 0.40

memory_scorer = MemoryScorer()
