"""
Permission OS - Unified Security Protocol Guard (Bela-AI V8)
File: backend/app/v8/safety/permission_os.py
"""

try:
    from app.v8.safety.risk_firewall import RiskFirewall
    from app.v8.safety.human_approval_gate import HumanApprovalGate
except ImportError:
    try:
        from .risk_firewall import RiskFirewall
        from .human_approval_gate import HumanApprovalGate
    except ImportError:
        from risk_firewall import RiskFirewall
        from human_approval_gate import HumanApprovalGate

class PermissionOS:
    """
    Coordinates risk reviews and enforces strict user gating rules before committing tasks to execution.
    """

    def __init__(self):
        self.firewall = RiskFirewall()
        self.approval_gate = HumanApprovalGate()

    def process_and_gate_plans(self, candidate_plans, swarm_decision):
        """
        Filters and locks dangerous plans, permitting safe paths to execute immediately.
        """
        executable_plans = []
        blocked_plans = []

        # Force lock if swarm rejected the plan completely
        if swarm_decision.get("decision") == "REJECT":
            for step in candidate_plans:
                self.approval_gate.hold_for_approval(step, "Swarm debate vetoed execution.")
                blocked_plans.append(step)
            return [], blocked_plans

        # Run firewall on each individual step
        for step in candidate_plans:
            firewall_eval = self.firewall.analyze_step_risk(step)
            
            # If flagged or if swarm requires manual review
            if firewall_eval["flagged"] or swarm_decision.get("decision") == "REVIEW_REQUIRED" or step.get("risk_score", 0) >= 70:
                reason = f"Firewall flagged as {firewall_eval['category']} (Risk: {firewall_eval['score']})"
                if swarm_decision.get("decision") == "REVIEW_REQUIRED":
                    reason = "Swarm debate inconclusive."
                    
                self.approval_gate.hold_for_approval(step, reason)
                blocked_plans.append(step)
            else:
                executable_plans.append(step)

        return executable_plans, blocked_plans
