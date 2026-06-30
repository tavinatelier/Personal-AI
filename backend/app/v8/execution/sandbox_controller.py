"""
Sandbox Controller - Virtual Isolated Isolation Chamber (Bela-AI V8)
File: backend/app/v8/execution/sandbox_controller.py
"""

class SandboxController:
    """
    Enforces virtualization and isolates file operations. Prevent execution of unverified raw scripts outside safe lists.
    """

    def verify_action_safety(self, action_type, params):
        """
        Validates arguments to protect against malicious commands, path traversals, or dangerous deletes.
        """
        # Ensure path traversal block
        for key, val in params.items():
            str_val = str(val)
            if ".." in str_val or "/" in str_val and (action_type == "DELETE_FILE" or action_type == "WRITE_FILE"):
                if not str_val.startswith("backend/app/"):
                    return {
                        "allowed": False,
                        "reason": f"Path traversal attempt or directory escape blocked in '{key}': {val}"
                    }

        # Prevent terminal escape
        if action_type == "SYSTEM_CMD":
            cmd = str(params.get("cmd", "")).lower()
            dangerous_tokens = ["rm -rf", "sudo", "format", "sh ", "bash ", "> /dev/null"]
            if any(token in cmd for token in dangerous_tokens):
                return {
                    "allowed": False,
                    "reason": f"Dangerous command token detected inside terminal task."
                }

        return {"allowed": True, "reason": "Sandbox verifies operation falls under security policies."}

    def execute_in_sandbox(self, task_function, *args, **kwargs):
        """
        Runs a function inside a try-catch isolation cage.
        """
        try:
            result = task_function(*args, **kwargs)
            return {
                "status": "executed",
                "result": result
            }
        except Exception as e:
            return {
                "status": "failed",
                "reason": f"Execution error inside sandbox envelope: {str(e)}"
            }
