"""
Bela-AI V4 State System: Task Tracker
Tracks chronological executions and generates summaries of multi-step jobs.
"""

from typing import Dict, Any, List
from app.state.task_state_manager import task_state_manager

class TaskTracker:
    def __init__(self):
        self.history: List[Dict[str, Any]] = []

    def start_tracking(self, task_id: str, title: str, steps_count: int) -> Dict[str, Any]:
        """Boots tracking parameters and registers them in task_state_manager."""
        state = task_state_manager.initialize_task(task_id, steps_count)
        state["title"] = title
        return state

    def record_progress(self, task_id: str, step_index: int, title: str, outcome_status: str, detail_msg: str):
        """Calibrates progress steps and logs results."""
        state = task_state_manager.get_task_state(task_id)
        if not state:
            return
        
        status = "running"
        if step_index >= state["total_steps"]:
            status = "completed"
        elif outcome_status == "failed":
            status = "failed"

        task_state_manager.update_step(
            task_id, 
            step_index, 
            status, 
            f"Step {step_index}: '{title}' transitioned to status '{outcome_status}'. Details: {detail_msg}"
        )

        if status in ["completed", "failed"]:
            self.history.append(state)

    def get_active_summary(self) -> List[Dict[str, Any]]:
        """Returns active summaries of all recorded tasks."""
        return list(task_state_manager.active_states.values())

task_tracker = TaskTracker()
