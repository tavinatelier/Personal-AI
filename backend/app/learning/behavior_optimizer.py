"""
Behavior Optimizer - Adaptation Engine (Bela-AI V7)
File: backend/app/learning/behavior_optimizer.py
"""

class BehaviorOptimizer:
    """
    Adjusts system behavior based on reward signals.
    """

    def __init__(self):
        self.weights = {
            "risk_tolerance": 0.5,
            "exploration": 0.5,
            "caution": 0.5
        }

    def update(self, reward):
        if reward > 0.5:
            self.weights["exploration"] += 0.05
            self.weights["risk_tolerance"] += 0.02
        if reward < 0:
            self.weights["caution"] += 0.1
            self.weights["risk_tolerance"] -= 0.05

        # clamp values
        for k in self.weights:
            self.weights[k] = max(0.0, min(1.0, self.weights[k]))

        return self.weights
