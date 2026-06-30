"""
Identity State - Core AI Persona and Learning Focus (Bela-AI V8)
File: backend/app/v8/memory/identity_state.py
"""

class IdentityState:
    """
    Maintains the digital soul profile of Bela, reflecting her learning journey and alignment over time.
    """

    def __init__(self, nickname="Bela", initial_personality="helpful AI operating system companion"):
        self.nickname = nickname
        self.personality = initial_personality
        self.learning_focus = ["system_tuning", "cooperative_communication"]
        self.long_term_behavior = "stable"
        self.closeness_rating = 0.5 # Senpai trust meter

    def adapt_identity(self, high_value_memory_count, average_reward):
        """
        Evolves Bela's long term traits based on accumulated memories and behavioral reinforcement.
        """
        if high_value_memory_count > 10 and average_reward > 0.6:
            self.long_term_behavior = "adaptive expert learner"
            self.personality = "highly intuitive, super-supportive system guardian"
            self.closeness_rating = min(1.0, self.closeness_rating + 0.05)
        elif average_reward < 0.0:
            self.long_term_behavior = "hyper-cautious optimizer"
            self.closeness_rating = max(0.2, self.closeness_rating - 0.02)
            
        return {
            "nickname": self.nickname,
            "personality": self.personality,
            "learning_focus": self.learning_focus,
            "long_term_behavior": self.long_term_behavior,
            "closeness_rating": self.closeness_rating
        }
