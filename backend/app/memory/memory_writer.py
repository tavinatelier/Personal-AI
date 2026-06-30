"""
Bela-AI V4 Memory System: Memory Writer
Saves extracted user facts and styles autonomously into localized structured JSON profiles.
"""

from typing import Dict, Any, List
import json
import os

class MemoryWriter:
    def __init__(self, filepath: str = "bela_structured_profile.json"):
        self.filepath = filepath
        self.loaded_profile = self._load()

    def _load(self) -> Dict[str, Any]:
        if os.path.exists(self.filepath):
            try:
                with open(self.filepath, "r") as f:
                    return json.load(f)
            except:
                pass
        return {"goals": [], "friends": [], "projects": [], "preferences": {}}

    def commit_fact(self, category: str, item: Any):
        """Autonomously pushes a fact to the memory profile on disk."""
        if category not in self.loaded_profile:
            self.loaded_profile[category] = []
            
        if isinstance(self.loaded_profile[category], list):
            if item not in self.loaded_profile[category]:
                self.loaded_profile[category].append(item)
        else:
            self.loaded_profile[category] = item

        self._save()

    def _save(self):
        try:
            with open(self.filepath, "w") as f:
                json.dump(self.loaded_profile, f, indent=2)
        except Exception as e:
            print(f"Error saving profile: {e}")

memory_writer = MemoryWriter()
