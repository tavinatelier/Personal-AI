"""
Episodic Stream - Sliding Window Cognitive Memory (Bela-AI V8)
File: backend/app/v8/memory/episodic_stream.py
"""

import time

class EpisodicStream:
    """
    Maintains a rolling stream of recent occurrences, thoughts, and outcomes.
    Acts as a short-term memory buffer used by self-improvement learning algorithms.
    """

    def __init__(self, capacity=50):
        self.capacity = capacity
        self.episodes = []

    def record_episode(self, focus, thoughts, plans, results):
        """
        Saves a single cognitive iteration episode.
        """
        episode = {
            "episode_id": f"epi_{int(time.time() * 100)}",
            "timestamp": time.time(),
            "focus": focus,
            "thoughts": list(thoughts),
            "plans_count": len(plans),
            "results": list(results)
        }
        
        self.episodes.append(episode)
        if len(self.episodes) > self.capacity:
            self.episodes.pop(0)

        return episode

    def get_recent_episodes(self, count=5):
        return self.episodes[-count:]
