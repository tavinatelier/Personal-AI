"""
Bela-AI V2 Task Queue
File: backend/app/queue/task_queue.py
"""

from app.utils.logger import logger
import collections

class TaskQueue:
    def __init__(self):
        self.queue = collections.deque()
        self.completed_history = []
        logger.info("Bela-AI V2 Sandboxed Task Queue initialized.")

    def push(self, task: dict):
        """Pushes a validated task action safely into the secure queue."""
        logger.info(f"Queueing secure task: {task.get('action')}")
        self.queue.append(task)

    def pop(self):
        """Retrieves the next task for execution."""
        if self.queue:
            task = self.queue.popleft()
            logger.info(f"De-queued task: {task.get('action')}")
            return task
        return None

    def list_queue(self) -> list:
        return list(self.queue)

    def record_completed(self, task: dict, result: str):
        task["status"] = "COMPLETED"
        task["result"] = result
        self.completed_history.append(task)
