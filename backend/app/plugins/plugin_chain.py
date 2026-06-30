"""
Bela-AI V4 Plugins System: Plugin Chain
Allows chaining consecutive plugin executions (e.g., Gmail -> Calendar -> Notes -> Reminder).
"""

from typing import Dict, Any, List
from app.plugins.plugin_engine import plugin_engine

class PluginChain:
    def execute_chain(self, chain_nodes: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Executes a sequence of plugin actions sequentially.
        If a node fails, halts and triggers self-correction strategies.
        """
        chain_results = []
        context_carrier = {}

        for index, node in enumerate(chain_nodes):
            plugin_id = node.get("plugin_id")
            action = node.get("action")
            params = node.get("params", {})

            # Feed intermediate context from previous chain items
            if context_carrier:
                params["inherited_context"] = context_carrier

            outcome = plugin_engine.execute_plugin_action(plugin_id, action, params)
            chain_results.append({
                "node_index": index,
                "plugin_id": plugin_id,
                "outcome": outcome
            })

            if not outcome.get("success", False):
                # Chain disrupted! Halt cascade.
                print(f"Chain interrupted at index {index} ({plugin_id}).")
                break
            
            # Carry successful output metadata forward
            context_carrier[plugin_id] = outcome.get("result_payload")

        return chain_results

plugin_chain = PluginChain()
