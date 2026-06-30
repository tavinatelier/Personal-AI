"""
Reasoning Graph - Goal and Thought Dependency Mapping (Bela-AI V8)
File: backend/app/v8/cognition/reasoning_graph.py
"""

class ReasoningGraph:
    """
    Maintains a linked network of concepts, active tasks, dependencies, and validation states.
    Allows Bela to perform complex multi-step reasoning before choosing actions.
    """

    def __init__(self):
        self.nodes = {}  # node_id -> {label, type, state}
        self.edges = []  # [{from, to, type}]

    def add_reasoning_node(self, node_id, label, node_type="thought", state="active"):
        self.nodes[node_id] = {
            "id": node_id,
            "label": label,
            "type": node_type,
            "state": state
        }
        return node_id

    def add_dependency(self, parent_id, child_id, relation_type="requires"):
        self.edges.append({
            "from": parent_id,
            "to": child_id,
            "type": relation_type
        })

    def get_resolvable_steps(self):
        """
        Calculates which nodes have all their dependency prerequisites completed.
        """
        completed = {nid for nid, node in self.nodes.items() if node["state"] == "completed"}
        resolvable = []

        for nid, node in self.nodes.items():
            if node["state"] != "active":
                continue
            
            # Find all nodes that this node depends on
            prereqs = [edge["to"] for edge in self.edges if edge["from"] == nid and edge["type"] == "requires"]
            
            if not prereqs or all(p in completed for p in prereqs):
                resolvable.append(node)

        return resolvable

    def mark_completed(self, node_id):
        if node_id in self.nodes:
            self.nodes[node_id]["state"] = "completed"
            return True
        return False
