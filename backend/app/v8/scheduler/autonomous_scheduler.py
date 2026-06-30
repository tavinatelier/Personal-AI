"""
Autonomous Scheduler - Multi-Thread Task Coordinator (Bela-AI V8)
File: backend/app/v8/scheduler/autonomous_scheduler.py
"""

try:
    from app.v8.scheduler.priority_clock import PriorityClock
    from app.v8.scheduler.background_task_loop import BackgroundTaskLoop
except ImportError:
    try:
        from .priority_clock import PriorityClock
        from .background_task_loop import BackgroundTaskLoop
    except ImportError:
        from priority_clock import PriorityClock
        from background_task_loop import BackgroundTaskLoop

class AutonomousScheduler:
    """
    Schedules future execution steps and maps concurrency pipelines.
    """

    def __init__(self):
        self.priority_clock = PriorityClock()
        self.background_loop = BackgroundTaskLoop()
        self.scheduled_queue = []

    def schedule_task(self, title, priority="medium", interval_ticks=0, payload=None):
        import time
        task = {
            "id": f"sc_task_{int(time.time() * 1000) % 100000}",
            "title": title,
            "priority": priority,
            "interval_ticks": interval_ticks,
            "last_run_tick": 0,
            "payload": payload or {},
            "created_at": time.time(),
            "status": "queued"
        }
        self.scheduled_queue.append(task)
        return task

    def dispatch_due_tasks(self, current_tick, memory_universe, context_reality):
        """
        Sorts the queue, finds active tasks that are due, and schedules daemon executions.
        """
        # Resolve sorting priority
        self.scheduled_queue = self.priority_clock.resolve_order(self.scheduled_queue)
        due_tasks = []

        for task in self.scheduled_queue:
            if task["status"] == "queued" and self.priority_clock.is_due(task, current_tick):
                task["status"] = "running"
                task["last_run_tick"] = current_tick
                due_tasks.append(task)

        # Run background loop tasks
        import time
        daemons_run = self.background_loop.run_idle_jobs(time.time(), memory_universe, context_reality)

        return {
            "dispatched_tasks": due_tasks,
            "daemons_run": daemons_run
        }

    def mark_completed(self, task_id):
        for task in self.scheduled_queue:
            if task["id"] == task_id:
                if task["interval_ticks"] > 0:
                    task["status"] = "queued" # reset for periodic
                else:
                    task["status"] = "completed"
                return True
        return False
