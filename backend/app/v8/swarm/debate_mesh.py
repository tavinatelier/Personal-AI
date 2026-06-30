"""
Debate Mesh - Swarm Agent Interactive Exchange (Bela-AI V8)
File: backend/app/v8/swarm/debate_mesh.py
"""

class DebateMesh:
    """
    Connects agents into a peer-to-peer discussion forum to challenge, validate, or refine ideas.
    """

    def __init__(self):
        self.debate_history = []

    def exchange_arguments(self, agents, proposed_plan):
        """
        Runs an active debate cycle where agents evaluate proposed plan steps.
        """
        session_id = f"deb_{__import__('time').time()}"
        arguments = []

        # Step 1: Initial opinions
        for agent in agents:
            opinion = agent.evaluate_plan(proposed_plan)
            arguments.append(opinion)

        # Step 2: Cross-agent commentary simulation (Scrutiny)
        debate_round = {
            "session_id": session_id,
            "plan": proposed_plan,
            "arguments": arguments,
            "status": "scrutinized"
        }
        
        self.debate_history.append(debate_round)
        if len(self.debate_history) > 100:
            self.debate_history.pop(0)

        return arguments
