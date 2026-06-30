"""
Goal Generator (Bela-AI V7)
File: backend/app/cognition/goal_generator.py
"""

import time

class GoalGenerator:
    """
    Converts thoughts + system state into goals.
    This is where Bela starts 'wanting' things.
    """

    def generate_goals(self, thoughts, context):
        system = context.get("system", {})
        cpu = system.get("cpu", 0)
        memory = system.get("memory", 0)

        goals = []

        # System-based goals
        if cpu > 80:
            goals.append({
                "type": "optimization",
                "goal": "Reduce CPU usage",
                "priority": "high",
                "reason": "High CPU detected"
            })

        if memory > 75:
            goals.append({
                "type": "optimization",
                "goal": "Optimize memory usage",
                "priority": "high",
                "reason": "High memory pressure"
            })

        # Thought-based goals
        for t in thoughts:
            if "memory" in t.lower():
                goals.append({
                    "type": "exploration",
                    "goal": "Analyze memory graph structure",
                    "priority": "medium",
                    "reason": "Thought triggered memory analysis"
                })

            if "optimize" in t.lower():
                goals.append({
                    "type": "optimization",
                    "goal": "Improve system efficiency",
                    "priority": "medium",
                    "reason": "Optimization intent detected"
                })

        # Idle system opportunity
        if cpu < 20 and memory < 40:
            goals.append({
                "type": "opportunity",
                "goal": "Run background system improvements",
                "priority": "low",
                "reason": "System idle state"
            })

        return goals
