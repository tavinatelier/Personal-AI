"""
Cognitive Kernel - Global Brain State (Bela-AI V8)
File: backend/app/v8/core/cognitive_kernel.py
"""

import time

class CognitiveKernel:
    """
    Unified brain state representing 'what is happening right now' inside Bela's cognitive field.
    Tracks active goals, system states, attention focus, and acts as the centralized brain synchronizer.
    """

    def __init__(self):
        self.active_goals = []
        self.system_state = {}
        self.memory_snapshot = {}
        self.attention_focus = "system_idle"
        self.last_sync_time = time.time()
        self.boot_time = time.time()
        self.cycle_count = 0

    def update(self, perception, memory):
        """
        Ingests perception and episodic memory snapshot to reconstruct the global brain state.
        """
        self.cycle_count += 1
        self.last_sync_time = time.time()
        
        # Capture current goals from perception/memory
        self.active_goals = perception.get("goals", [])
        
        # Compile global memory snapshot
        self.memory_snapshot = {
            "total_nodes": len(memory.get("nodes", {})),
            "total_edges": len(memory.get("edges", [])),
            "beliefs": memory.get("beliefs", {}),
            "personality_focus": memory.get("identity", {}).get("personality", "helpful AI companion")
        }

        # Calculate operational and cognitive pressure indicators
        self.system_state = {
            "active_tasks": len(perception.get("tasks", [])),
            "memory_pressure": len(memory.get("nodes", {})),
            "goal_pressure": len(self.active_goals),
            "cpu_load": perception.get("system", {}).get("cpu", 10.0),
            "memory_usage": perception.get("system", {}).get("memory", 35.0),
            "uptime_seconds": round(time.time() - self.boot_time, 2),
            "cycle_count": self.cycle_count,
            "status": "synchronized"
        }

        # Dynamically pivot attention based on priorities
        if self.system_state["active_tasks"] > 0:
            self.attention_focus = "task_execution"
        elif self.system_state["goal_pressure"] > 3:
            self.attention_focus = "strategic_planning"
        elif self.system_state["cpu_load"] > 75.0:
            self.attention_focus = "resource_saving"
        else:
            self.attention_focus = "continuous_learning"

        return self.system_state

    def get_full_snapshot(self):
        """
        Returns a complete view of the global cognitive kernel state.
        """
        return {
            "active_goals": self.active_goals,
            "system_state": self.system_state,
            "memory_snapshot": self.memory_snapshot,
            "attention_focus": self.attention_focus,
            "last_sync_time": self.last_sync_time
        }
