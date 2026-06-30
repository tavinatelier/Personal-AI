"""
Dependency Engine (Bela-AI V7)
File: backend/app/autonomy/dependency_engine.py
"""

class DependencyEngine:
    """
    Builds relationships between tasks.
    """

    def build_dependencies(self, plans):
        for plan in plans:
            steps = plan["steps"]
            dependencies = []

            for i in range(len(steps)):
                if i == 0:
                    dependencies.append({
                        "step": steps[i],
                        "depends_on": None
                    })
                else:
                    dependencies.append({
                        "step": steps[i],
                        "depends_on": steps[i - 1]
                    })

            plan["dependencies"] = dependencies

        return plans
