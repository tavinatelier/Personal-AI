"""
Living Memory Graph - Core Memory Brain (Bela-AI V7)
File: backend/app/memory/living_memory_graph.py
"""

import time

class LivingMemoryGraph:
    """
    Memory is no longer static.
    It behaves like a living network.
    """

    def __init__(self):
        self.nodes = {}  # memory_id -> memory
        self.edges = []  # relationships

    def add_memory(self, memory_text, memory_type="event"):
        memory_id = str(len(self.nodes) + 1)

        self.nodes[memory_id] = {
            "id": memory_id,
            "text": memory_text,
            "type": memory_type,
            "strength": 0.5,
            "created_at": time.time(),
            "last_accessed": time.time()
        }

        return memory_id

    def link_memories(self, id1, id2, relation="related_to"):
        self.edges.append({
            "from": id1,
            "to": id2,
            "relation": relation
        })

    def get_memory(self, memory_id):
        mem = self.nodes.get(memory_id)

        if mem:
            mem["last_accessed"] = time.time()
            mem["strength"] += 0.01  # reinforcement

        return mem
