"""
Memory Weighter - Importance Engine (Bela-AI V7)
File: backend/app/memory/memory_weighter.py
"""

class MemoryWeighter:
    """
    Assigns importance scores to memories.
    """

    def calculate_weight(self, memory_text, context=None):
        weight = 0.1

        if "error" in memory_text.lower():
            weight += 0.4

        if "goal" in memory_text.lower():
            weight += 0.3

        if "user" in memory_text.lower():
            weight += 0.2

        if len(memory_text) > 100:
            weight += 0.1

        return min(weight, 1.0)
