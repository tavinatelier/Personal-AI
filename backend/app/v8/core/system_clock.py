"""
System Clock - Time and Cycle Tick Regulator (Bela-AI V8)
File: backend/app/v8/core/system_clock.py
"""

import time

class SystemClock:
    """
    Manages cycle ticks, latency metrics, and synchronizes real-time cycles for continuous autonomy.
    Provides standard and idle cycle times, ensuring the cognitive loop does not saturate resources.
    """

    def __init__(self, base_interval=5.0, idle_interval=10.0):
        self.base_interval = base_interval
        self.idle_interval = idle_interval
        self.tick_count = 0
        self.last_tick_time = time.time()
        self.history = []

    def tick(self, active_state=True):
        """
        Calculates cycle elapsed duration and returns sleep delay required to maintain rhythm.
        """
        now = time.time()
        elapsed = now - self.last_tick_time
        self.last_tick_time = now
        self.tick_count += 1
        
        # Track cycle duration history
        self.history.append({
            "tick": self.tick_count,
            "timestamp": now,
            "duration": elapsed
        })
        if len(self.history) > 100:
            self.history.pop(0)

        # Determine target sleep window based on whether there's active load
        target = self.base_interval if active_state else self.idle_interval
        delay = max(0.1, target)
        
        return {
            "tick": self.tick_count,
            "elapsed": elapsed,
            "recommended_sleep_sec": delay
        }

    def get_average_cycle_duration(self):
        """
        Computes rolling average cycle durations for telemetry monitoring.
        """
        if not self.history:
            return 0.0
        return sum(h["duration"] for h in self.history) / len(self.history)
