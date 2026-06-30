"""
Permission Gateway (Bela-AI V7)
File: backend/app/world_interface/permission_gateway.py
"""

class PermissionGateway:
    """
    Controls whether an action is allowed or blocked.
    """

    SAFE_ACTIONS = {
        "read_system",
        "analyze_data",
        "generate_report",
        "list_files"
    }

    DANGEROUS_ACTIONS = {
        "delete_file",
        "install_software",
        "send_message",
        "modify_system",
        "network_request_external"
    }

    def check_permission(self, action_type: str):
        if action_type in self.SAFE_ACTIONS:
            return {
                "allowed": True,
                "reason": "Safe action auto-approved"
            }

        if action_type in self.DANGEROUS_ACTIONS:
            return {
                "allowed": False,
                "reason": "Requires manual user approval"
            }

        return {
            "allowed": False,
            "reason": "Unknown action type - blocked by default"
        }
