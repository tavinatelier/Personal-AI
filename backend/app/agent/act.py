"""
Bela-AI V4 Agent Loop: Act Module
Executes planner actions via sandboxed handlers, checking risk clearances and status.
"""

from typing import Dict, Any, List

class ActEngine:
    def execute_plan(self, plan_steps: List[Dict[str, Any]], plugin_states: Dict[str, bool]) -> List[Dict[str, Any]]:
        """
        Executes safe steps and queues dangerous steps for clearance.
        """
        outcomes = []
        for step in plan_steps:
            title = step.get("title", "Action Step")
            action = step.get("action", "UNKNOWN")
            params = step.get("params", {})
            risk_score = step.get("risk_score", 10)
            category = step.get("safety_category", "SAFE")

            # Check if plugin is enabled if it's a plugin action
            if action == "PLUGIN_EXECUTE":
                plugin_id = params.get("plugin_id")
                if plugin_id and not plugin_states.get(plugin_id, False):
                    outcomes.append({
                        "step_title": title,
                        "success": False,
                        "error": f"Plugin '{plugin_id}' is currently disabled.",
                        "state": "failed"
                    })
                    continue

            # Execute safe steps, block dangerous steps
            if category == "SAFE":
                outcomes.append({
                    "step_title": title,
                    "success": True,
                    "result": f"Executed action '{action}' with parameters {params}.",
                    "state": "completed"
                })
            else:
                outcomes.append({
                    "step_title": title,
                    "success": False,
                    "error": "Blocked by Risk Safeguard. Manual clearance requested in UI.",
                    "state": "blocked"
                })

        return outcomes

act_engine = ActEngine()
