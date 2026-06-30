"""
Bela-AI V2 Decision Engine
File: backend/app/agent/decision_engine.py
"""

from app.utils.logger import logger

class DecisionEngine:
    def __init__(self):
        logger.info("Bela-AI V2 Decision Engine booted.")

    def evaluate(self, message: str) -> str:
        """Determines the appropriate cognitive pathway.
        
        Returns one of:
        - "RESPOND_DIRECTLY"
        - "TRIGGER_TOOL_PLAN"
        - "ESCALATE_PERMISSION"
        """
        msg_lower = message.lower()
        
        # Simple cognitive classification rules
        if any(trigger in msg_lower for trigger in ["delete", "remove", "wipe", "uninstall"]):
            logger.info("Decision: Input classifies as DANGEROUS action. Escalating for Permission Confirmation.")
            return "ESCALATE_PERMISSION"
            
        if any(trigger in msg_lower for trigger in ["open", "launch", "write", "save", "search", "create"]):
            logger.info("Decision: Input classifies as execution plan. Triggering Tool Planner.")
            return "TRIGGER_TOOL_PLAN"
            
        logger.info("Decision: General conversation detected. Direct response formulated.")
        return "RESPOND_DIRECTLY"
