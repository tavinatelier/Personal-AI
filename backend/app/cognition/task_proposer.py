"""
Task Proposer (Bela-AI V7)
File: backend/app/cognition/task_proposer.py
"""

class TaskProposer:
    """
    Converts goals into structured tasks (NOT execution).
    """

    def propose_tasks(self, goals):
        tasks = []

        for goal in goals:
            if goal["type"] == "optimization":
                tasks.append({
                    "task": f"Analyze and optimize: {goal['goal']}",
                    "steps": [
                        "Inspect system metrics",
                        "Identify bottleneck",
                        "Suggest optimization strategy"
                    ],
                    "priority": goal["priority"]
                })

            elif goal["type"] == "exploration":
                tasks.append({
                    "task": f"Explore: {goal['goal']}",
                    "steps": [
                        "Scan memory graph",
                        "Identify patterns",
                        "Summarize findings"
                    ],
                    "priority": goal["priority"]
                })

            elif goal["type"] == "opportunity":
                tasks.append({
                    "task": f"Investigate opportunity: {goal['goal']}",
                    "steps": [
                        "Validate opportunity",
                        "Estimate benefit",
                        "Propose action plan"
                    ],
                    "priority": goal["priority"]
                })

        return tasks
