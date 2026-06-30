"""
Action Router (Bela-AI V7)
File: backend/app/world_interface/action_router.py
"""

# Try both package-level imports and direct local imports
try:
    from app.world_interface.system_bridge import SystemBridge
    from app.world_interface.permission_gateway import PermissionGateway
    from app.world_interface.execution_sandbox import ExecutionSandbox
    from app.world_interface.audit_logger import AuditLogger
except ImportError:
    try:
        from .system_bridge import SystemBridge
        from .permission_gateway import PermissionGateway
        from .execution_sandbox import ExecutionSandbox
        from .audit_logger import AuditLogger
    except ImportError:
        from system_bridge import SystemBridge
        from permission_gateway import PermissionGateway
        from execution_sandbox import ExecutionSandbox
        from audit_logger import AuditLogger

class ActionRouter:
    """
    Coordinates translation, checks safety authorization, 
    routes to sandboxed execution environment, and registers entries in the Audit Log.
    """

    def __init__(self):
        self.bridge = SystemBridge()
        self.permissions = PermissionGateway()
        self.sandbox = ExecutionSandbox()
        self.logger = AuditLogger()

    def run(self, task):
        # STEP 1: Convert task -> action
        action = self.bridge.translate(task)

        # STEP 2: Check permission
        permission = self.permissions.check_permission(action["action_type"])

        if not permission["allowed"]:
            self.logger.log({
                "task": task,
                "action": action,
                "status": "BLOCKED",
                "reason": permission["reason"]
            })

            return {
                "status": "blocked",
                "reason": permission["reason"]
            }

        # STEP 3: Execute in sandbox
        result = self.sandbox.execute(action)

        # STEP 4: Log everything
        self.logger.log({
            "task": task,
            "action": action,
            "result": result
        })

        return result
