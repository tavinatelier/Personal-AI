"""
Reward Model - Learning Signal Engine (Bela-AI V7)
File: backend/app/learning/reward_model.py
"""

class RewardModel:
    """
    Converts outcomes into learning signals.
    """

    def compute_reward(self, analysis):
        score = analysis["performance_score"]

        if score > 5:
            return 1.0   # strong positive learning signal
        if score > 0:
            return 0.5   # mild improvement
        if score == 0:
            return 0.1   # neutral

        return -0.5      # negative feedback
