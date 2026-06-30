"""
Swarm Manager - Main Swarm Orchestrator (Bela-AI V7)
File: backend/app/swarm/swarm_manager.py
"""

# Try both package-level imports and direct local imports
try:
    from app.swarm.agent_brain import AgentBrain
    from app.swarm.debate_engine import DebateEngine
    from app.swarm.consensus_engine import ConsensusEngine
    from app.swarm.conflict_resolver import ConflictResolver
except ImportError:
    try:
        from .agent_brain import AgentBrain
        from .debate_engine import DebateEngine
        from .consensus_engine import ConsensusEngine
        from .conflict_resolver import ConflictResolver
    except ImportError:
        from agent_brain import AgentBrain
        from debate_engine import DebateEngine
        from consensus_engine import ConsensusEngine
        from conflict_resolver import ConflictResolver

class SwarmManager:
    """
    Orchestrates the debate, conflict resolution, and consensus process of multiple agents.
    """

    def __init__(self):
        self.agents = [
            AgentBrain("planner", "logical"),
            AgentBrain("critic", "critical"),
            AgentBrain("optimist", "optimistic")
        ]

        self.debate_engine = DebateEngine()
        self.consensus_engine = ConsensusEngine()
        self.conflict_resolver = ConflictResolver()

    def process(self, context):
        # STEP 1: Debate
        arguments = self.debate_engine.run_debate(self.agents, context)

        # STEP 2: Resolve conflict
        resolution = self.conflict_resolver.resolve(arguments)

        # STEP 3: Consensus decision
        decision = self.consensus_engine.decide(arguments)

        return {
            "arguments": arguments,
            "resolution": resolution,
            "decision": decision
        }
