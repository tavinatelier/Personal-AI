"""
Memory Rewriter - Self-Editing Memory (Bela-AI V7)
File: backend/app/memory/memory_rewriter.py
"""

class MemoryRewriter:
    """
    Allows memory correction and refinement.
    """

    def rewrite(self, memory_graph):
        for mem_id, mem in memory_graph.nodes.items():
            if mem["strength"] < 0.2:
                if not mem["text"].startswith("[LOW IMPORTANCE]"):
                    mem["text"] = "[LOW IMPORTANCE] " + mem["text"]
            elif mem["strength"] > 0.8:
                if not mem["text"].startswith("[HIGH PRIORITY]"):
                    mem["text"] = "[HIGH PRIORITY] " + mem["text"]

        return memory_graph
