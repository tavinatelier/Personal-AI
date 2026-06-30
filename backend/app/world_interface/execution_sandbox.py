"""
Execution Sandbox (Bela-AI V7)
File: backend/app/world_interface/execution_sandbox.py
"""

class ExecutionSandbox:
    """
    Executes only SAFE actions in isolated environment.
    """

    def execute(self, action):
        action_type = action.get("action_type")

        if action_type == "analyze_data":
            return {
                "status": "executed",
                "result": "System analysis completed safely"
            }

        if action_type == "list_files":
            return {
                "status": "executed",
                "result": ["file1.txt", "file2.log", "config.json"]
            }

        return {
            "status": "blocked",
            "reason": "Action not allowed in sandbox"
        }
