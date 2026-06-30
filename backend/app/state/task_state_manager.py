"""
Bela-AI V4 State System: Task State Manager
Stores and calibrates active running, pending, and failed states for complex multi-step pipelines.
"""

from typing import Dict, Any, Optional

class TaskStateManager:
    def __init__(self):
        self.active_states: Dict[str, Dict[str, Any]] = {}

    def initialize_task(self, task_id: str, total_steps: int) -> Dict[str, Any]:
        """Registers a new multi-step tracker node."""
        state = {
            "task_id": task_id,
            "status": "pending",
            "current_step": 0,
            "total_steps": total_steps,
            "failed": False,
            "retry_count": 0,
            "logs": ["Task initialized."]
        }
        self.active_states[task_id] = state
        return state

    def update_step(self, task_id: str, step_index: int, status: str, log_message: Optional[str] = None) -> Optional[Dict[str, Any]]:
        """Updates progression values for a specific step."""
        if task_id not in self.active_states:
            return None
        
        state = self.active_states[task_id]
        state["current_step"] = step_index
        state["status"] = status
        
        if log_message:
            state["logs"].append(log_message)
            
        if status == "failed":
            state["failed"] = True
            
        return state

    def record_retry(self, task_id: str) -> Optional[Dict[str, Any]]:
        """Increments retry counts if transient errors occur."""
        if task_id not in self.active_states:
            return None
        state = self.active_states[task_id]
        state["retry_count"] += 1
        state["logs"].append(f"Triggering automatic retry attempt #{state['retry_count']}")
        return state

    def get_task_state(self, task_id: str) -> Optional[Dict[str, Any]]:
        """Fetches the state dictionary of an active task."""
        return self.active_states.get(task_id)

task_state_manager = TaskStateManager()
