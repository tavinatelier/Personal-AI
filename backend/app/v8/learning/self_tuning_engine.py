"""
Self-Tuning Engine - Parameter Adaptor (Bela-AI V8)
File: backend/app/v8/learning/self_tuning_engine.py
"""

try:
    from app.v8.learning.reinforcement_cycle import ReinforcementCycle
    from app.v8.learning.behavior_drift_controller import BehaviorDriftController
except ImportError:
    try:
        from .reinforcement_cycle import ReinforcementCycle
        from .behavior_drift_controller import BehaviorDriftController
    except ImportError:
        from reinforcement_cycle import ReinforcementCycle
        from behavior_drift_controller import BehaviorDriftController

class SelfTuningEngine:
    """
    Optimizes weights, cycle intervals, and safety thresholds based on the feedback reward signal.
    """

    def __init__(self):
        self.reinforcement = ReinforcementCycle()
        self.drift_controller = BehaviorDriftController()
        
        # Hyperparameters
        self.weights = {
            "safety_sensitivity": 0.5,
            "execution_bias": 0.25,
            "cognitive_rigor": 0.6
        }

    def tune(self, execution_results, context_reality):
        """
        Runs a gradient-like weight tweak step and returns clamped results.
        """
        reward = self.reinforcement.calculate_reward(execution_results, context_reality)
        
        # Adjust based on reward
        learning_rate = 0.05
        updates = {}
        
        if reward > 0.3:
            # Positive reinforcement: make system slightly more optimistic and active
            updates["execution_bias"] = self.weights["execution_bias"] + (learning_rate * reward)
            updates["safety_sensitivity"] = self.weights["safety_sensitivity"] - (learning_rate * 0.1)
        elif reward < -0.2:
            # Negative feedback: tighten safety margins immediately
            updates["safety_sensitivity"] = self.weights["safety_sensitivity"] + (learning_rate * abs(reward))
            updates["execution_bias"] = self.weights["execution_bias"] - (learning_rate * abs(reward))

        # Merge updates and apply drift damping clamps
        merged = {**self.weights, **updates}
        self.weights = self.drift_controller.calibrate_and_clamp(merged)

        return {
            "reward": reward,
            "weights": self.weights,
            "strategy": {
                "mode": "focused_execution" if self.weights["execution_bias"] > 0.4 else "cautious_auditing"
            }
        }
