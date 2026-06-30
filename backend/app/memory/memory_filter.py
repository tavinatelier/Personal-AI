"""
Bela-AI V4 Memory System: Memory Filter
Filters low-value noise facts, ensuring only relevant memories populate the Structured Memory DB.
"""

from typing import Dict, Any, List
from app.memory.memory_scorer import memory_scorer

class MemoryFilter:
    def __init__(self, threshold: float = 0.35):
        self.threshold = threshold

    def filter_noise(self, candidate_memories: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Processes a list of memories and drops any item scoring below the threshold.
        """
        filtered = []
        for memory in candidate_memories:
            text = memory.get("fact", "")
            category = memory.get("category", "general")
            score = memory.get("importance_score")
            
            # Autonomously calculate score if missing
            if score is None:
                score = memory_scorer.assess_importance(text, category)
                memory["importance_score"] = score

            if score >= self.threshold:
                filtered.append(memory)
            else:
                # Logged as filtered out conversational chatter
                print(f"Filtered low-value chatter: '{text}' (Score: {score})")
                
        return filtered

memory_filter = MemoryFilter()
