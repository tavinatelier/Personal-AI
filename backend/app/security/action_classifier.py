"""
Bela-AI V2 Action Classifier
File: backend/app/security/action_classifier.py
"""

from app.utils.logger import logger

class ActionClassifier:
    def __init__(self):
        # List of classified policies
        self.dangerous_actions = ["DELETE_FILE", "INSTALL_SOFTWARE", "SYSTEM_CHANGE", "SEND_EXTERNAL_MESSAGE"]
        self.safe_actions = ["OPEN_APP", "WRITE_FILE", "READ_FILE", "SEARCH_WEB", "STREAM_AUDIO", "REMEMBER_THIS"]

    def classify(self, action_name: str) -> str:
        """Audits the action string and returns its security tier."""
        act_upper = action_name.upper()
        if act_upper in self.dangerous_actions:
            logger.warning(f"Security Audit: Action '{action_name}' flagged as DANGEROUS.")
            return "DANGEROUS"
            
        logger.info(f"Security Audit: Action '{action_name}' approved with SAFE status.")
        return "SAFE"
