"""
Multi-Agent Orchestrator - Swarm Team Core (Bela-AI V8)
File: backend/app/v8/swarm/multi_agent_orchestrator.py
"""

try:
    from app.v8.swarm.debate_mesh import DebateMesh
    from app.v8.swarm.consensus_layer import ConsensusLayer
except ImportError:
    try:
        from .debate_mesh import DebateMesh
        from .consensus_layer import ConsensusLayer
    except ImportError:
        from debate_mesh import DebateMesh
        from consensus_layer import ConsensusLayer

class SwarmAgentNode:
    """
    Individually biased reasoning node representing an expert agent.
    """
    def __init__(self, name, expertise, bias_score):
        self.name = name
        self.expertise = expertise
        self.bias_score = bias_score

    def evaluate_plan(self, plan):
        """
        Gives customized feedback on proposed plans based on expertise and bias.
        """
        # If plan is empty, provide neutral
        if not plan:
            return {"agent": self.name, "opinion": "No plan parameters found.", "score": 0.0}

        highest_risk = max([step.get("risk_score", 10) for step in plan]) if plan else 10

        if self.expertise == "security_critic":
            if highest_risk > 70:
                return {
                    "agent": self.name,
                    "opinion": f"CRITICAL HAZARD: Risk score {highest_risk} exceeds sandbox tolerances. Strongly veto execution.",
                    "score": -0.7
                }
            elif highest_risk > 40:
                return {
                    "agent": self.name,
                    "opinion": f"CAUTION: Potential side effects detected. Keep tracking security rule parameters.",
                    "score": -0.2
                }
            else:
                return {
                    "agent": self.name,
                    "opinion": "System checks cleared. Operations are cataloged under safe thresholds.",
                    "score": 0.3
                }

        elif self.expertise == "performance_optimist":
            if highest_risk > 70:
                return {
                    "agent": self.name,
                    "opinion": "HIGH RISK: Although risky, this action might resolve critical bottlenecks.",
                    "score": 0.2
                }
            else:
                return {
                    "agent": self.name,
                    "opinion": "PROCEED: Fast resolution flow. Ready to commit to task execution.",
                    "score": 0.8
                }

        # Default logical agent
        return {
            "agent": self.name,
            "opinion": "BALANCED: Cost-benefit ratio is acceptable. Proceed with standard safety check.",
            "score": 0.25
        }


class MultiAgentOrchestrator:
    """
    Initializes and coordinates the Swarm of agents, pushing candidates through debate and consensus.
    """

    def __init__(self):
        self.agents = [
            SwarmAgentNode("SecurityOfficer", "security_critic", -0.4),
            SwarmAgentNode("ExecutionOptimist", "performance_optimist", 0.7),
            SwarmAgentNode("SystemPlanner", "logical_analyst", 0.2)
        ]
        self.debate_mesh = DebateMesh()
        self.consensus_layer = ConsensusLayer()

    def process_debate(self, proposed_plan):
        """
        Feeds candidate steps into the debate mesh and resolves consensus outcomes.
        """
        arguments = self.debate_mesh.exchange_arguments(self.agents, proposed_plan)
        decision = self.consensus_layer.audit_debates(arguments)
        
        return {
            "arguments": arguments,
            "decision": decision
        }
