"""
Human Approval Gate - User Authorization Gating (Bela-AI V8)
File: backend/app/v8/safety/human_approval_gate.py
"""

class HumanApprovalGate:
    """
    Maintains items that are held back from execution pending user interaction.
    """

    def __init__(self):
        self.pending_tasks = {}

    def hold_for_approval(self, step, reason):
        """
        Locks a step inside the permission vault.
        """
        step_id = step.get("id")
        self.pending_tasks[step_id] = {
            "step": step,
            "blocked_reason": reason,
            "status": "pending_override"
        }
        return step_id

    def approve(self, step_id):
        """
        Releases the task from the vault for execution.
        """
        if step_id in self.pending_tasks:
            record = self.pending_tasks.pop(step_id)
            record["status"] = "approved"
            return record["step"]
        return None

    def deny(self, step_id):
        """
        Cancels the task and logs rejection.
        """
        if step_id in self.pending_tasks:
            self.pending_tasks.pop(step_id)
            return True
        return False

    def get_pending(self):
        return list(self.pending_tasks.values())
