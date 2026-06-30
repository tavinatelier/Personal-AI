"""
Risk Firewall - Dynamic Risk Assessor (Bela-AI V8)
File: backend/app/v8/safety/risk_firewall.py
"""

class RiskFirewall:
    """
    Acts as a gateway, scrutinizing plan steps and classifying them into clear risk tiers.
    """

    def analyze_step_risk(self, step):
        """
        Determines the safety category and risk index of a proposed task.
        """
        action = step.get("action", "")
        params = step.get("params", {})
        
        # High base risks for destructive actions
        if action == "DELETE_FILE":
            return {"score": 85, "category": "DANGEROUS", "flagged": True}
        elif action == "SYSTEM_CMD":
            cmd = str(params.get("cmd", "")).lower()
            if "npm" in cmd or "pip" in cmd:
                return {"score": 60, "category": "DANGEROUS", "flagged": True}
            return {"score": 75, "category": "DANGEROUS", "flagged": True}
        elif action == "WRITE_FILE":
            # Writing files in state directory is safe, writing general code files can be dangerous
            filename = params.get("filename", "")
            if filename.endswith(".py") or filename.endswith(".ts") or filename.endswith(".sh"):
                return {"score": 70, "category": "DANGEROUS", "flagged": True}
            return {"score": 25, "category": "SAFE", "flagged": False}
        elif action == "WEB_SEARCH":
            return {"score": 5, "category": "SAFE", "flagged": False}
        elif action == "VOICE_SYNTH":
            return {"score": 2, "category": "SAFE", "flagged": False}

        return {"score": 10, "category": "SAFE", "flagged": False}
