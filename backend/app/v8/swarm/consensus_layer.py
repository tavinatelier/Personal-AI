"""
Consensus Layer - Swarm Decision Voting (Bela-AI V8)
File: backend/app/v8/swarm/consensus_layer.py
"""

class ConsensusLayer:
    """
    Calculates final voting scores from swarm agents and determines whether a plan should execute.
    """

    def audit_debates(self, agent_opinions):
        """
        Processes a list of agent thoughts, computing average confidence and approval states.
        """
        if not agent_opinions:
            return {"decision": "REVIEW_REQUIRED", "confidence": 0.0, "reason": "No agent votes recorded."}

        total_score = 0.0
        votes_count = len(agent_opinions)

        for opinion in agent_opinions:
            total_score += opinion.get("score", 0.0)

        average_score = total_score / votes_count if votes_count > 0 else 0.0

        # Consensus thresholds
        if average_score >= 0.3:
            return {
                "decision": "APPROVE",
                "confidence": round(average_score, 3),
                "reason": "Swarm agrees the action path is optimized and safe."
            }
        elif average_score <= -0.2:
            return {
                "decision": "REJECT",
                "confidence": round(average_score, 3),
                "reason": "Risk analysis agent group flagged critical vulnerabilities or low efficiency."
            }
        else:
            return {
                "decision": "REVIEW_REQUIRED",
                "confidence": round(average_score, 3),
                "reason": "Swarm debate was inconclusive. Handing over to interactive approval gates."
            }
