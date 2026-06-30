"""
Intent Model - Action Intent Classifier (Bela-AI V8)
File: backend/app/v8/cognition/intent_model.py
"""

class IntentModel:
    """
    Classifies raw perception signals and text into highly structured action intent packets.
    """

    def classify(self, text):
        """
        Extracts semantic intents and tags safety profiles.
        """
        raw_text = text.lower()
        intent = "unknown"
        action_mapping = "SYSTEM_CMD"
        risk_profile = "SAFE"
        risk_score = 10

        if "analyze" in raw_text or "scan" in raw_text or "evaluate" in raw_text:
            intent = "analyze_data"
            action_mapping = "PLUGIN_EXECUTE"
            risk_score = 15
        elif "file" in raw_text or "read" in raw_text or "write" in raw_text:
            intent = "file_manipulation"
            action_mapping = "WRITE_FILE"
            risk_score = 30
            risk_profile = "SAFE"
        elif "delete" in raw_text or "remove" in raw_text:
            intent = "file_destruction"
            action_mapping = "DELETE_FILE"
            risk_score = 80
            risk_profile = "DANGEROUS"
        elif "install" in raw_text or "setup" in raw_text or "npm" in raw_text or "pip" in raw_text:
            intent = "system_install"
            action_mapping = "SYSTEM_CMD"
            risk_score = 90
            risk_profile = "CRITICAL"
        elif "search" in raw_text or "google" in raw_text:
            intent = "web_search"
            action_mapping = "WEB_SEARCH"
            risk_score = 5
        elif "speak" in raw_text or "say" in raw_text or "voice" in raw_text:
            intent = "voice_synthesis"
            action_mapping = "VOICE_SYNTH"
            risk_score = 2

        return {
            "intent": intent,
            "action_mapping": action_mapping,
            "risk_score": risk_score,
            "safety_category": risk_profile,
            "original_text": text
        }
