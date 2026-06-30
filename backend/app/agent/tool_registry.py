"""
Bela-AI V2 Tool Registry
File: backend/app/agent/tool_registry.py
"""

from app.utils.logger import logger

class ToolRegistry:
    def __init__(self):
        self.tools = {}
        self.register_default_tools()

    def register_tool(self, name: str, description: str, category: str, handler):
        self.tools[name] = {
            "description": description,
            "category": category,  # "SAFE" or "DANGEROUS"
            "handler": handler
        }
        logger.info(f"Registered tool: '{name}' ({category})")

    def register_default_tools(self):
        # Default Tool simulations
        self.register_tool(
            "open_app", 
            "Launches a local computer application.", 
            "SAFE", 
            self._mock_open_app
        )
        self.register_tool(
            "write_file", 
            "Writes custom data or text code to local storage.", 
            "SAFE", 
            self._mock_write_file
        )
        self.register_tool(
            "delete_file", 
            "Deletes or modifies a file on the local filesystem.", 
            "DANGEROUS", 
            self._mock_delete_file
        )
        self.register_tool(
            "search_web", 
            "Searches Google for technical answers or real-time topics.", 
            "SAFE", 
            self._mock_search_web
        )
        self.register_tool(
            "control_mouse", 
            "Performs cursor navigation or automated clicks.", 
            "SAFE", 
            self._mock_control_mouse
        )

    def get_tool(self, name: str) -> dict | None:
        return self.tools.get(name)

    # Core implementations
    def _mock_open_app(self, params: dict) -> str:
        app_name = params.get("app_name", "App")
        return f"Successfully executed: sys.process.start('{app_name}')"

    def _mock_write_file(self, params: dict) -> str:
        fn = params.get("file_name", "temp.txt")
        return f"File creation complete: wrote bytes to '{fn}'"

    def _mock_delete_file(self, params: dict) -> str:
        fn = params.get("file_name", "temp.txt")
        return f"FileSystem Action: permanently unlinked '{fn}'"

    def _mock_search_web(self, params: dict) -> str:
        q = params.get("query", "")
        return f"Search result: Retrieved 3 resources for query '{q}'"

    def _mock_control_mouse(self, params: dict) -> str:
        return "Cursor repositioned safely: PyAutoGUI coordinates loaded."
