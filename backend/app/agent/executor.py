"""
Bela-AI V2 Agent Plan Executor
File: backend/app/agent/executor.py
"""

from app.utils.logger import logger
from app.agent.tool_registry import ToolRegistry

class PlanExecutor:
    def __init__(self, registry: ToolRegistry):
        self.registry = registry

    def execute_step(self, step) -> dict:
        """Executes a single step safely through the registered tools."""
        logger.info(f"Executing planned step {step.step_id}: action={step.action}")
        step.status = "RUNNING"
        
        # Find matching tool handler
        tool_name = step.action.lower()
        tool = self.registry.get_tool(tool_name)
        
        if not tool:
            # Fallback mock for other actions (e.g., STREAM_AUDIO)
            logger.warning(f"No specific handler in registry for '{step.action}'. Executing fallback action.")
            step.status = "COMPLETED"
            return {"status": "SUCCESS", "message": f"Simulated {step.action} successfully."}
            
        try:
            # Run the registered tool's implementation
            handler_result = tool["handler"](step.params)
            step.status = "COMPLETED"
            logger.info(f"Step {step.step_id} completed successfully.")
            return {"status": "SUCCESS", "message": handler_result}
        except Exception as e:
            step.status = "FAILED"
            logger.error(f"Step {step.step_id} execution failed: {e}")
            return {"status": "FAILED", "error": str(e)}
