"""
Attention Controller - Focus System (Bela-AI V7)
File: backend/app/consciousness/attention_controller.py
"""

class AttentionController:
    """
    Controls what Bela 'focuses on' internally.
    """

    def __init__(self):
        self.focus = None

    def update_focus(self, thoughts: list):
        if not thoughts:
            self.focus = "idle"
            return self.focus

        # pick most important thought (simple heuristic)
        priority_keywords = ["error", "high", "optimize", "memory", "system"]

        for thought in thoughts:
            if any(k in thought.lower() for k in priority_keywords):
                self.focus = thought
                return self.focus

        self.focus = thoughts[0]
        return self.focus
