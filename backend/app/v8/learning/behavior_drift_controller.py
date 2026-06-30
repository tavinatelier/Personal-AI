"""
Behavior Drift Controller - Safeguard Against Drift (Bela-AI V8)
File: backend/app/v8/learning/behavior_drift_controller.py
"""

class BehaviorDriftController:
    """
    Safeguards against erratic behavioral shifts. Ensures tuning metrics stay within strict operating rails.
    """

    def __init__(self, safe_bounds=None):
        self.bounds = safe_bounds or {
            "safety_sensitivity": (0.2, 0.9),
            "execution_bias": (-0.5, 0.9),
            "idle_loop_tick_sec": (1.0, 30.0)
        }
        self.drift_log = []

    def calibrate_and_clamp(self, params):
        """
        Clamps updated metrics to strict operating thresholds and records drift anomalies.
        """
        clamped_params = {}
        for key, val in params.items():
            if key in self.bounds:
                low, high = self.bounds[key]
                clamped_val = max(low, min(high, val))
                if clamped_val != val:
                    self.drift_log.append({
                        "param": key,
                        "attempted": val,
                        "clamped": clamped_val,
                        "timestamp": __import__("time").time()
                    })
                clamped_params[key] = clamped_val
            else:
                clamped_params[key] = val
        return clamped_params
