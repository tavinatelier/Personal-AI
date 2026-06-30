"""
Task Decomposer (Bela-AI V7)
File: backend/app/autonomy/task_decomposer.py
"""

class TaskDecomposer:
    """
    Breaks plans into atomic execution units.
    """

    def decompose(self, plans):
        atomic_tasks = []

        for plan in plans:
            for step in plan["steps"]:
                atomic_tasks.append({
                    "parent_goal": plan["goal"],
                    "task": step,
                    "priority": plan["priority"],
                    "context": plan["type"]
                })

        return atomic_tasks
