"""
Consensus Engine - Decision Maker (Bela-AI V7)
File: backend/app/swarm/consensus_engine.py
"""

class ConsensusEngine:
    """
    Aggregates swarm opinions into one decision.
    """

    def decide(self, arguments):
        total_score = 0
        count = 0

        for arg in arguments:
            total_score += arg["score"]
            count += 1

        avg = total_score / count if count > 0 else 0

        if avg > 0.3:
            return {
                "decision": "APPROVE",
                "confidence": avg
            }
        elif avg < -0.2:
            return {
                "decision": "REJECT",
                "confidence": avg
            }

        return {
            "decision": "REVIEW_REQUIRED",
            "confidence": avg
        }
