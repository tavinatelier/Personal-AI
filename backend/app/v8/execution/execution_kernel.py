"""
Execution Kernel - OS Action Coordinator (Bela-AI V8)
File: backend/app/v8/execution/execution_kernel.py
"""

try:
    from app.v8.execution.sandbox_controller import SandboxController
    from app.v8.execution.tool_runtime import ToolRuntime
except ImportError:
    try:
        from .sandbox_controller import SandboxController
        from .tool_runtime import ToolRuntime
    except ImportError:
        from sandbox_controller import SandboxController
        from tool_runtime import ToolRuntime

class ExecutionKernel:
    """
    Coordinates tool execution, validates parameters via sandbox rules, and captures exit codes.
    """

    def __init__(self):
        self.sandbox = SandboxController()
        self.runtime = ToolRuntime()

    def run_task(self, step):
        """
        Receives a Planner Step, verifies it, executes inside the sandbox cage, and logs results.
        """
        action = step.get("action", "")
        params = step.get("params", {})

        # Step 1: Sandbox verification
        safety_check = self.sandbox.verify_action_safety(action, params)
        if not safety_check["allowed"]:
            return {
                "status": "blocked",
                "reason": safety_check["reason"]
            }

        # Step 2: Match tools to runtime execution
        if action == "WRITE_FILE":
            name = params.get("filename", "scratch.txt")
            content = params.get("content", "default text")
            exec_func = lambda: self.runtime.write_scratchfile(name, content)
            
        elif action == "DELETE_FILE":
            name = params.get("filename", "scratch.txt")
            exec_func = lambda: self.runtime.delete_scratchfile(name)
            
        elif action == "WEB_SEARCH":
            query = params.get("query", "Bela-AI V8")
            exec_func = lambda: self.runtime.web_search(query)
            
        elif action == "VOICE_SYNTH":
            text = params.get("text", "Senpai, I'm thinking!")
            exec_func = lambda: self.runtime.voice_synth(text)
            
        else:
            # Fallback mock task
            exec_func = lambda: f"Executed virtual task action '{action}' smoothly."

        # Execute securely inside the sandbox wrapper
        return self.sandbox.execute_in_sandbox(exec_func)
