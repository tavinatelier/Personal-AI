"""
Memory Decay Engine - Forgetting System (Bela-AI V7)
File: backend/app/memory/memory_decay_engine.py
"""

import time

class MemoryDecayEngine:
    """
    Weak memories fade over time.
    """

    def apply_decay(self, memory_graph):
        now = time.time()

        for mem_id, mem in memory_graph.nodes.items():
            age = now - mem["last_accessed"]
            decay = age * 0.00001
            mem["strength"] -= decay

            if mem["strength"] < 0:
                mem["strength"] = 0

        return memory_graph
