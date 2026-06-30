"""
Reinforcement Cycle - Cognitive Reward Processor (Bela-AI V8)
File: backend/app/v8/learning/reinforcement_cycle.py
"""

class ReinforcementCycle:
    """
    Evaluates execution results to generate reward vectors, steering Bela's future cognitive decisions.
    """

    def calculate_reward(self, execution_results, context_reality):
        """
        Derives a numeric reward signal based on execution results.
        """
        if not execution_results:
            return 0.0 # Neural default

        gains = 0.0
        penalties = 0.0

        for res in execution_results:
            status = res.get("status", "unknown").lower()
            if status == "executed":
                gains += 0.25 # standard success increment
            elif status == "failed":
                penalties += 0.50 # error penalty
            elif status == "blocked":
                penalties += 0.10 # small penalty for being overly cautious

        # Adjust score based on environmental load
        system_load = context_reality.get("system", {})
        if system_load.get("cpu", 0) > 80.0:
            penalties += 0.15 # penalty for running heavy loads under stress

        final_reward = gains - penalties
        return max(-1.0, min(1.0, final_reward))
