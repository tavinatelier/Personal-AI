"""
Opportunity Detector (Bela-AI V7)
File: backend/app/cognition/opportunity_detector.py
"""

class OpportunityDetector:
    """
    Detects hidden opportunities for improvement.
    """

    def detect(self, context, thoughts):
        opportunities = []

        system = context.get("system", {})
        active_missions = context.get("active_missions", [])

        # No active missions = opportunity
        if len(active_missions) == 0:
            opportunities.append({
                "type": "productivity",
                "opportunity": "No active missions detected",
                "suggestion": "Propose new useful task set"
            })

        # High resource + idle = optimization opportunity
        if system.get("cpu", 0) < 30:
            opportunities.append({
                "type": "optimization",
                "opportunity": "Low CPU usage detected",
                "suggestion": "Run system optimization routines"
            })

        # Thought-driven opportunity
        for t in thoughts:
            if "analyze" in t.lower():
                opportunities.append({
                    "type": "analysis",
                    "opportunity": "Analysis opportunity detected",
                    "suggestion": "Deep system inspection recommended"
                })

        return opportunities
