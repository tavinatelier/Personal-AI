"""
Agent Brain - Individual Reasoning Agent (Bela-AI V7)
File: backend/app/swarm/agent_brain.py
"""

class AgentBrain:
    """
    Represents a single reasoning agent in the swarm.
    """

    def __init__(self, name, personality_bias):
        self.name = name
        self.bias = personality_bias  # e.g. "optimistic", "critical", "logical"

    def think(self, context):
        goals = context.get("goals", [])

        if self.bias == "critical":
            return {
                "agent": self.name,
                "opinion": "This approach has risks and inefficiencies that must be scrutinized.",
                "score": -0.4
            }

        if self.bias == "optimistic":
            return {
                "agent": self.name,
                "opinion": "This plan is highly promising and should proceed immediately.",
                "score": 0.7
            }

        if self.bias == "logical":
            return {
                "agent": self.name,
                "opinion": "Evaluate based strictly on cost-benefit ratio and system metrics.",
                "score": 0.2
            }

        return {
            "agent": self.name,
            "opinion": "No strong position on this initiative.",
            "score": 0.0
        }
