"""
Bela-AI V4 Agent Loop: Reflection Engine
The core system evaluating failures like "file not found", adjusting target variables, and logging lessons.
"""

from typing import Dict, Any, List

class ReflectionEngine:
    def __init__(self):
        self.lessons_learned: List[Dict[str, Any]] = [
            {"issue": "file not found", "solution": "Verify file tree paths in CodeExplorer, create folder if nonexistent."}
        ]

    def self_reflect(self, action_name: str, status: str, error_msg: str = "") -> Dict[str, Any]:
        """
        Runs right after any action execution. If it failed, analyzes why and saves an improvement node.
        """
        needs_strategy_change = status == "failed"
        lesson = None

        if needs_strategy_change:
            err_lower = error_msg.lower()
            if "not found" in err_lower or "no such file" in err_lower:
                lesson = {
                    "issue": "file not found during " + action_name,
                    "solution": "Generate file with default parameters using WRITE_FILE, or notify Senpai."
                }
            elif "permission" in err_lower or "denied" in err_lower:
                lesson = {
                    "issue": "security authorization failure",
                    "solution": "Trigger a Safeguard clearance request and notify UI overlay."
                }
            else:
                lesson = {
                    "issue": "runtime operational anomaly",
                    "solution": "Retry action with relaxed parameters or trigger neural plugin fallback."
                }
            
            if lesson and lesson not in self.lessons_learned:
                self.lessons_learned.append(lesson)

        return {
            "action": action_name,
            "success": status == "completed",
            "needs_strategy_change": needs_strategy_change,
            "lesson_extracted": lesson,
            "updated_lessons_count": len(self.lessons_learned)
        }

reflection_engine = ReflectionEngine()
