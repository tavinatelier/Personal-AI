"""
Bela-AI V2 Agent Core - Task Planner
File: backend/app/agent/planner.py
"""

from app.utils.logger import logger

class ActionStep:
    def __init__(self, step_id: str, action: str, params: dict, category: str = "SAFE"):
        self.step_id = step_id
        self.action = action  # e.g., "OPEN_APP", "WRITE_FILE", "DELETE_FILE"
        self.params = params
        self.category = category  # "SAFE" or "DANGEROUS"
        self.status = "PENDING"  # PENDING, APPROVED, RUNNING, COMPLETED, FAILED

    def to_dict(self):
        return {
            "step_id": self.step_id,
            "action": self.action,
            "params": self.params,
            "category": self.category,
            "status": self.status
        }

class BelaPlanner:
    def __init__(self):
        logger.info("Initializing Bela-AI V2 Task Planner...")

    def create_plan(self, message: str) -> list[ActionStep]:
        """Parses user requests and decomposes them into a linear action plan."""
        msg_lower = message.lower()
        plan = []
        
        # Step decomposition simulation based on user prompt
        if "vs code" in msg_lower or "visual studio code" in msg_lower:
            plan.append(ActionStep(
                step_id="step_1",
                action="OPEN_APP",
                params={"app_name": "Visual Studio Code"},
                category="SAFE"
            ))
            plan.append(ActionStep(
                step_id="step_2",
                action="SEARCH_WEB",
                params={"query": "latest TypeScript best practices"},
                category="SAFE"
            ))
        elif "play" in msg_lower and "music" in msg_lower:
            plan.append(ActionStep(
                step_id="step_1",
                action="STREAM_AUDIO",
                params={"track_id": "lofi_coding_session_01"},
                category="SAFE"
            ))
        elif "write" in msg_lower or "save" in msg_lower or "note" in msg_lower:
            plan.append(ActionStep(
                step_id="step_1",
                action="WRITE_FILE",
                params={"file_name": "senpai_notes.txt", "content": "Keep doing great things, Senpai!"},
                category="SAFE"
            ))
        elif "delete" in msg_lower or "wipe" in msg_lower:
            # Demonstration of a DANGEROUS action requiring human validation
            plan.append(ActionStep(
                step_id="step_1",
                action="DELETE_FILE",
                params={"file_name": "temp_logs.db"},
                category="DANGEROUS"
            ))
            
        logger.info(f"Generated task plan containing {len(plan)} discrete stages.")
        return plan
