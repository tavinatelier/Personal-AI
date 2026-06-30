"""
Belief System - AI Opinion Layer (Bela-AI V7)
File: backend/app/memory/belief_system.py
"""

class BeliefSystem:
    """
    Stores AI-derived beliefs about the world/user/system.
    """

    def __init__(self):
        self.beliefs = {}

    def update_belief(self, key, value, confidence=0.5):
        if key not in self.beliefs:
            self.beliefs[key] = {
                "value": value,
                "confidence": confidence
            }
        else:
            # gradual update
            old = self.beliefs[key]
            old["confidence"] = (old["confidence"] + confidence) / 2
            old["value"] = value

    def get_belief(self, key):
        return self.beliefs.get(key)
