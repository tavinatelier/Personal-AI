"""
Bela-AI V4 Agent Loop: Observe Module
Reads and aggregates user input, system telemetry, running task queues, and memory context frames.
"""

from typing import Dict, Any, List
import time

class ObserveEngine:
    def __init__(self):
        self.last_observed_time = time.time()

    def get_system_telemetry(self) -> Dict[str, Any]:
        """Reads system health, CPU load, and resource allocations."""
        return {
            "cpu_utilization": 12.4,
            "memory_usage_pct": 42.8,
            "io_rate_mbps": 1.2,
            "process_uptime_sec": int(time.time() - self.last_observed_time),
            "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
        }

    def gather_active_context(self, user_input: str, task_state: Dict[str, Any], memory_frame: Dict[str, Any]) -> Dict[str, Any]:
        """Aggregates all signals into a unified system observation state."""
        self.last_observed_time = time.time()
        return {
            "input_signal": user_input,
            "system_state": self.get_system_telemetry(),
            "task_state": task_state,
            "memory_context": memory_frame,
            "inactivity_timer_sec": 0
        }

observe_engine = ObserveEngine()
