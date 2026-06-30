"""
Bela-AI V4 Plugins System: Plugin Router
Autonomously routes user prompts to the correct combination of registered plugins.
"""

from typing import Dict, Any, List
from app.plugins.plugin_chain import plugin_chain

class PluginRouter:
    def route_and_execute(self, user_intent: str, query_params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Autonomously detects if multiple plugins should be chained.
        Example: "Schedule meeting, email summary, and save notes"
        routes to Calendar -> Gmail -> Notes plugins.
        """
        intent_lower = user_intent.lower()
        chain_nodes = []

        # 1. Calendar matching
        if any(w in intent_lower for w in ["schedule", "meeting", "calendar", "event"]):
            chain_nodes.append({
                "plugin_id": "calendar_scheduler",
                "action": "schedule_event",
                "params": {"title": query_params.get("meeting_title", "Sync Event")}
            })

        # 2. Gmail matching
        if any(w in intent_lower for w in ["email", "gmail", "send", "draft"]):
            chain_nodes.append({
                "plugin_id": "gmail_sync",
                "action": "send_summary",
                "params": {"recipient": query_params.get("email_recipient", "Senpai")}
            })

        # 3. Notes system matching
        if any(w in intent_lower for w in ["note", "save", "write", "summary"]):
            chain_nodes.append({
                "plugin_id": "system_control",
                "action": "write_note",
                "params": {"file_path": "meeting_notes.txt"}
            })

        # Execute chain if nodes matching
        results = []
        if chain_nodes:
            results = plugin_chain.execute_chain(chain_nodes)

        return {
            "prompt_evaluated": user_intent,
            "plugins_matched": [node["plugin_id"] for node in chain_nodes],
            "execution_outcomes": results,
            "chain_length": len(chain_nodes)
        }

plugin_router = PluginRouter()
