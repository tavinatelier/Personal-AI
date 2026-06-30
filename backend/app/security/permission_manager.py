"""
Bela-AI V2 Permission Manager
File: backend/app/security/permission_manager.py
"""

from app.utils.logger import logger

class PermissionManager:
    def __init__(self):
        # Keeps track of manual user approvals
        self.pending_permissions = {}
        logger.info("Bela-AI V2 Permission Guard module active.")

    def check_authorization(self, action_step: dict) -> bool:
        """Determines if an action is pre-authorized or requires interactive user consent."""
        category = action_step.get("category", "SAFE")
        action = action_step.get("action", "")
        
        if category == "SAFE":
            logger.info(f"Permission Granted: '{action}' resides in the SAFE tools policy.")
            return True
            
        # Dangerous actions require explicit consent
        logger.warning(f"Permission Blocked: '{action}' has a DANGEROUS rating. Explicit user consent required.")
        return False

    def request_human_approval(self, step_id: str, action_step: dict):
        """Registers a permission request to await client-side feedback."""
        self.pending_permissions[step_id] = {
            "step": action_step,
            "status": "AWAITING_APPROVAL"
        }
        logger.info(f"Registered approval token for Step {step_id}.")

    def approve_step(self, step_id: str) -> bool:
        if step_id in self.pending_permissions:
            self.pending_permissions[step_id]["status"] = "APPROVED"
            logger.info(f"Human authorized Step {step_id}. Continuing sequence execution.")
            return True
        return False
