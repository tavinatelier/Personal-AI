"""
Bela-AI V2 Job Executor Background Worker
File: backend/app/queue/job_executor.py
"""

from app.utils.logger import logger
from app.queue.task_queue import TaskQueue
from app.agent.executor import PlanExecutor

class JobExecutorWorker:
    def __init__(self, queue: TaskQueue, plan_executor: PlanExecutor):
        self.queue = queue
        self.plan_executor = plan_executor

    def run_next_job(self) -> dict | None:
        """Pulls a job from the queue and executes it through the safe tool layer."""
        step_dict = self.queue.pop()
        if not step_dict:
            return None
            
        logger.info(f"Worker pulled job: {step_dict.get('action')}. Running now...")
        
        # Convert dict back to action step representation for the PlanExecutor
        from app.agent.planner import ActionStep
        step = ActionStep(
            step_id=step_dict.get("step_id", "step_0"),
            action=step_dict.get("action", "UNKNOWN"),
            params=step_dict.get("params", {}),
            category=step_dict.get("category", "SAFE")
        )
        
        result = self.plan_executor.execute_step(step)
        
        # Save historical trace
        self.queue.record_completed(step_dict, result.get("message", "Executed"))
        
        return result
