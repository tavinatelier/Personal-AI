"""
Global Memory Universe - Central Living Memory Graph (Bela-AI V8)
File: backend/app/v8/memory/global_memory_universe.py
"""

import time

class GlobalMemoryUniverse:
    """
    Maintains a structured, evolving database of knowledge, facts, user traits, and system beliefs.
    """

    def __init__(self):
        self.nodes = {}  # memory_id -> memory dictionary
        self.edges = []  # relationships
        self.beliefs = {}  # key -> {value, confidence}
        self.personality = {
            "personality": "helpful AI companion",
            "learning_focus": ["system_tuning", "user_cooperation"],
            "long_term_behavior": "stable"
        }

    def add_node(self, text, memory_type="event", strength=0.5):
        node_id = f"mem_{len(self.nodes) + 1}_{int(time.time() * 10) % 1000}"
        self.nodes[node_id] = {
            "id": node_id,
            "text": text,
            "type": memory_type,
            "strength": strength,
            "created_at": time.time(),
            "last_accessed": time.time()
        }
        return node_id

    def add_edge(self, id1, id2, relation="associated_with"):
        self.edges.append({
            "from": id1,
            "to": id2,
            "relation": relation
        })

    def update_belief(self, key, value, confidence=0.5):
        if key not in self.beliefs:
            self.beliefs[key] = {"value": value, "confidence": confidence}
        else:
            old = self.beliefs[key]
            old["confidence"] = (old["confidence"] + confidence) / 2
            old["value"] = value

    def get_snapshot(self):
        return {
            "nodes": self.nodes,
            "edges": self.edges,
            "beliefs": self.beliefs,
            "identity": self.personality
        }
