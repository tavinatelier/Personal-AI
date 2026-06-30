"""
Thought Generator - Internal Thinking Engine (Bela-AI V7)
File: backend/app/consciousness/thought_generator.py
"""

import random

class ThoughtGenerator:
    """
    Generates internal thoughts based on system state.
    """

    def generate(self, context: dict):
        system = context.get("system", {})
        cpu = system.get("cpu", 0)
        memory = system.get("memory", 0)

        thoughts = []

        # System awareness thoughts
        if cpu > 80:
            thoughts.append("System load is high. Optimization may be required.")
        elif memory > 75:
            thoughts.append("Memory usage is elevated. Possible cleanup needed.")
        elif cpu < 20 and memory < 40:
            thoughts.append("System is idle. Opportunity for background tasks.")

        # General cognition drift (simulated curiosity)
        curiosity_thoughts = [
            "I should analyze recent task efficiency.",
            "I wonder how user behavior patterns are changing.",
            "Could plugin system be improved further?",
            "Memory graph might need restructuring."
        ]

        thoughts.append(random.choice(curiosity_thoughts))

        return thoughts
