"""
Debate Engine - Multi-Agent Discussion (Bela-AI V7)
File: backend/app/swarm/debate_engine.py
"""

class DebateEngine:
    """
    Agents debate a decision before execution.
    """

    def run_debate(self, agents, context):
        arguments = []

        for agent in agents:
            arguments.append(agent.think(context))

        return arguments
