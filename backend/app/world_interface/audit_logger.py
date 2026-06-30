"""
Audit Logger (Bela-AI V7)
File: backend/app/world_interface/audit_logger.py
"""

import time

class AuditLogger:
    """
    Logs all AI decisions and actions.
    """

    def __init__(self):
        self.logs = []

    def log(self, data):
        entry = {
            "timestamp": time.time(),
            "data": data
        }

        self.logs.append(entry)
        print("📜 AUDIT LOG:", entry)
        return entry
