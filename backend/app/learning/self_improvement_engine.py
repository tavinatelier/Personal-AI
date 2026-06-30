"""
Self Improvement Engine - Main Learning Loop (Bela-AI V7)
File: backend/app/learning/self_improvement_engine.py
"""

# Try both package-level imports and direct local imports
try:
    from app.learning.performance_analyzer import PerformanceAnalyzer
    from app.learning.reward_model import RewardModel
    from app.learning.behavior_optimizer import BehaviorOptimizer
    from app.learning.experience_memory import ExperienceMemory
    from app.learning.strategy_evolver import StrategyEvolver
except ImportError:
    try:
        from .performance_analyzer import PerformanceAnalyzer
        from .reward_model import RewardModel
        from .behavior_optimizer import BehaviorOptimizer
        from .experience_memory import ExperienceMemory
        from .strategy_evolver import StrategyEvolver
    except ImportError:
        from performance_analyzer import PerformanceAnalyzer
        from reward_model import RewardModel
        from behavior_optimizer import BehaviorOptimizer
        from experience_memory import ExperienceMemory
        from strategy_evolver import StrategyEvolver

class SelfImprovementEngine:
    """
    Orchestrates performance reviews, updates behavior weights via reward mechanisms,
    evolves decision strategies, and stores experiential logs.
    """

    def __init__(self):
        self.analyzer = PerformanceAnalyzer()
        self.reward_model = RewardModel()
        self.optimizer = BehaviorOptimizer()
        self.memory = ExperienceMemory()
        self.evolver = StrategyEvolver()

    def learn(self, action_log, context):
        # STEP 1: analyze performance
        analysis = self.analyzer.analyze(action_log)

        # STEP 2: compute reward signal
        reward = self.reward_model.compute_reward(analysis)

        # STEP 3: update behavior weights
        updated_weights = self.optimizer.update(reward)

        # STEP 4: evolve strategy
        strategy = self.evolver.evolve(updated_weights, context)

        # STEP 5: store experience
        self.memory.add({
            "analysis": analysis,
            "reward": reward,
            "strategy": strategy
        })

        return {
            "analysis": analysis,
            "reward": reward,
            "weights": updated_weights,
            "strategy": strategy
        }
