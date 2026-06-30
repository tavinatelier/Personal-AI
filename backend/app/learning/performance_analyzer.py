"""
Performance Analyzer - Decision Analytics (Bela-AI V7)
File: backend/app/learning/performance_analyzer.py
"""

class PerformanceAnalyzer:
    """
    Evaluates quality of decisions made by Bela.
    """

    def analyze(self, action_log):
        score = 0

        for entry in action_log:
            if entry.get("status") == "executed" or entry.get("result", {}).get("status") == "executed":
                score += 1

            if entry.get("status") == "blocked" or entry.get("result", {}).get("status") == "blocked":
                score -= 0.2

            # Check inside result if nested
            res_val = entry.get("result")
            if res_val:
                if isinstance(res_val, dict):
                    if "error" in str(res_val.get("result", "")).lower() or "error" in str(res_val.get("reason", "")).lower():
                        score -= 0.5
                else:
                    if "error" in str(res_val).lower():
                        score -= 0.5

        return {
            "performance_score": score,
            "total_actions": len(action_log)
        }
