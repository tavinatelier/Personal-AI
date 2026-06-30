"""
System Bridge (Bela-AI V7)
File: backend/app/world_interface/system_bridge.py
"""

class SystemBridge:
    """
    Converts AI plans into executable system requests.
    """

    def translate(self, task):
        task_text = task.get("task", "").lower()
        
        if "analyze" in task_text:
            return {
                "action_type": "analyze_data",
                "payload": task
            }

        if "file" in task_text:
            return {
                "action_type": "list_files",
                "payload": task
            }

        if "install" in task_text:
            return {
                "action_type": "install_software",
                "payload": task
            }

        return {
            "action_type": "unknown",
            "payload": task
        }
