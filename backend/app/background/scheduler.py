"""
Bela-AI V4 Background Intelligence: Scheduler
Schedules, schedules, and triggers timed cron-like reminders and periodic checks.
"""

from typing import Dict, Any, List
import time

class BackgroundScheduler:
    def __init__(self):
        self.scheduled_jobs: List[Dict[str, Any]] = [
            {
                "job_id": "cron_wellness_check",
                "title": "Wellness Matcha Reminders",
                "interval_sec": 3600,
                "last_trigger": time.time()
            }
        ]

    def register_reminder(self, title: str, delay_seconds: int) -> Dict[str, Any]:
        """Registers a localized reminder for the user."""
        job = {
            "job_id": f"rem_{int(time.time())}",
            "title": title,
            "trigger_time": time.time() + delay_seconds,
            "completed": False
        }
        self.scheduled_jobs.append(job)
        return job

    def check_pending_jobs(self) -> List[Dict[str, Any]]:
        """Scans scheduled items to check which are due for execution."""
        due_jobs = []
        now = time.time()
        for job in self.scheduled_jobs:
            if not job.get("completed", False):
                trigger_t = job.get("trigger_time")
                if trigger_t and now >= trigger_t:
                    job["completed"] = True
                    due_jobs.append(job)
        return due_jobs

background_scheduler = BackgroundScheduler()
