"""
Conflict Resolver - Disagreement Handler (Bela-AI V7)
File: backend/app/swarm/conflict_resolver.py
"""

class ConflictResolver:
    """
    Handles disagreement between agents.
    """

    def resolve(self, arguments):
        positive = [a for a in arguments if a["score"] > 0]
        negative = [a for a in arguments if a["score"] < 0]

        return {
            "positive_count": len(positive),
            "negative_count": len(negative),
            "status": "balanced" if len(positive) == len(negative) else "skewed"
        }
