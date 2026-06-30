"""
Identity Core - System Identity Engine (Bela-AI V7)
File: backend/app/memory/identity_core.py
"""

class IdentityCore:
    """
    Defines who Bela is over time.
    """

    def __init__(self):
        self.identity = {
            "personality": "helpful AI operating system companion",
            "learning_focus": [],
            "long_term_behavior": "stable"
        }

    def evolve_identity(self, memory_graph):
        high_value_memories = [
            m for m in memory_graph.nodes.values()
            if m["strength"] > 0.7
        ]

        if len(high_value_memories) > 5:
            self.identity["long_term_behavior"] = "adaptive learner"

        return self.identity
