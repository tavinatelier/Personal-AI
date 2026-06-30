"""
Priority Scheduler (Bela-AI V7)
File: backend/app/autonomy/priority_scheduler.py
"""

class PriorityScheduler:
    """
    Orders plans based on importance + system state.
    """

    def schedule(self, plans):
        def score(plan):
            base = 0

            if plan["priority"] == "high":
                base += 100
            elif plan["priority"] == "medium":
                base += 50
            else:
                base += 10

            base += plan["estimated_complexity"] * 5
            return base

        sorted_plans = sorted(plans, key=score, reverse=True)
        return sorted_plans
