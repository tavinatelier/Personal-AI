"""
Priority Clock - Job Run Resolver (Bela-AI V8)
File: backend/app/v8/scheduler/priority_clock.py
"""

class PriorityClock:
    """
    Ranks task execution orders and flags items that have missed their target deadlines.
    """

    def resolve_order(self, task_list):
        """
        Sorts tasks by priority and resource demands.
        """
        priority_map = {"high": 1, "medium": 2, "low": 3, "background": 4}

        def sort_key(task):
            p_val = priority_map.get(task.get("priority", "low").lower(), 3)
            # Higher priority, lower value goes first
            return (p_val, task.get("created_at", 0))

        return sorted(task_list, key=sort_key)

    def is_due(self, task, current_tick):
        """
        Checks if a periodic scheduled task is due.
        """
        interval = task.get("interval_ticks", 0)
        if interval <= 0:
            return True
            
        last_run = task.get("last_run_tick", 0)
        return (current_tick - last_run) >= interval
