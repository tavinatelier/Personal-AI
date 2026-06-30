"""
Experience Memory - Learning Storage (Bela-AI V7)
File: backend/app/learning/experience_memory.py
"""

import time

class ExperienceMemory:
    """
    Stores past experiences for learning.
    """

    def __init__(self):
        self.experiences = []

    def add(self, experience):
        self.experiences.append({
            "experience": experience,
            "timestamp": time.time()
        })

    def get_all(self):
        return self.experiences
