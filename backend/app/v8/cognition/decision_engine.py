"""
Decision Engine - Strategic Action Selector (Bela-AI V8)
File: backend/app/v8/cognition/decision_engine.py
"""

# Try relative or absolute import fallbacks
try:
    from app.v8.cognition.intent_model import IntentModel
    from app.v8.cognition.reasoning_graph import ReasoningGraph
except ImportError:
    try:
        from .intent_model import IntentModel
        from .reasoning_graph import ReasoningGraph
    except ImportError:
        from intent_model import IntentModel
        from reasoning_graph import ReasoningGraph

class DecisionEngine:
    """
    Decides the optimal sequence of actions given the current context, beliefs, and reasoning state.
    """

    def __init__(self):
        self.intent_classifier = IntentModel()
        self.graph = ReasoningGraph()

    def formulate_plan(self, context, inputs):
        """
        Translates raw inputs and system telemetry context into sequential Planner Steps.
        """
        candidate_steps = []
        
        # Load user raw input commands as reasoning nodes
        for idx, item in enumerate(inputs):
            text = item.get("payload", {}).get("text", "") or str(item.get("payload", ""))
            if not text:
                continue
                
            classification = self.intent_classifier.classify(text)
            node_id = f"node_{item['id']}"
            
            self.graph.add_reasoning_node(
                node_id=node_id,
                label=f"Resolve user command: {text}",
                node_type="user_command",
                state="active"
            )

            # Generate plan structure
            candidate_steps.append({
                "id": f"step_{idx}_{item['id'][-4:]}",
                "title": f"Process {classification['intent'].replace('_', ' ').title()}",
                "description": f"Decisive operational execution for intent '{classification['intent']}'.",
                "action": classification["action_mapping"],
                "params": {"user_text": text, "intent": classification["intent"]},
                "risk_score": classification["risk_score"],
                "safety_category": classification["safety_category"]
            })

        # If no active inputs, verify if any background goals are active
        if not candidate_steps:
            system_metrics = context.get("system", {})
            if system_metrics.get("cpu", 0) > 80.0:
                self.graph.add_reasoning_node("reduce_load", "Optimize OS usage", "maintenance")
                candidate_steps.append({
                    "id": "step_maintenance_cpu",
                    "title": "Clean CPU threads",
                    "description": "High CPU utilization detected. Initiating load shedding.",
                    "action": "PLUGIN_EXECUTE",
                    "params": {"plugin_id": "system_control", "mode": "idle_thread_gc"},
                    "risk_score": 15,
                    "safety_category": "SAFE"
                })

        return candidate_steps
