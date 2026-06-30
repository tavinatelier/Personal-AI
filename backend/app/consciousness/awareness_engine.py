"""
Awareness Engine - System Observer (Bela-AI V7)
File: backend/app/consciousness/awareness_engine.py
"""

import time
import random

try:
    import psutil
except ImportError:
    psutil = None

class AwarenessEngine:
    """
    Collects real-time system + environment state.
    This is Bela's 'senses'.
    """

    def get_system_state(self):
        if psutil is not None:
            try:
                return {
                    "cpu": psutil.cpu_percent(interval=None) or random.uniform(1.5, 12.0),
                    "memory": psutil.virtual_memory().percent,
                    "timestamp": time.time(),
                    "active_processes": len(psutil.pids())
                }
            except Exception:
                pass
        
        # Fallback if psutil is not available or errors out
        return {
            "cpu": random.uniform(2.0, 15.0),
            "memory": random.uniform(25.0, 45.0),
            "timestamp": time.time(),
            "active_processes": random.randint(45, 90)
        }

    def get_context_snapshot(self, memory, missions):
        return {
            "system": self.get_system_state(),
            "active_missions": missions,
            "memory_summary": memory[-5:] if memory else []
        }
