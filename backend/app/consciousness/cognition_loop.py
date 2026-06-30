"""
Cognition Loop - Main Thinking Engine with Swarm Intelligence & Self-Improvement (Bela-AI V7)
File: backend/app/consciousness/cognition_loop.py
"""

import time
import sys
import os

# Adjust path for seamless loading
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Ensure package context imports work smoothly if run directly or as a package
try:
    from app.consciousness.awareness_engine import AwarenessEngine
    from app.consciousness.thought_generator import ThoughtGenerator
    from app.consciousness.attention_controller import AttentionController
    from app.cognition.goal_generator import GoalGenerator
    from app.cognition.opportunity_detector import OpportunityDetector
    from app.cognition.task_proposer import TaskProposer
    
    # PHASE 3 ADDITIONS
    from app.autonomy.planner_core import PlannerCore
    from app.autonomy.dependency_engine import DependencyEngine
    from app.autonomy.priority_scheduler import PriorityScheduler
    from app.autonomy.task_decomposer import TaskDecomposer
    from app.autonomy.execution_blueprint import ExecutionBlueprint

    # PHASE 4 ADDITIONS
    from app.world_interface.action_router import ActionRouter

    # PHASE 5 ADDITIONS
    from app.memory.living_memory_graph import LivingMemoryGraph
    from app.memory.memory_weighter import MemoryWeighter
    from app.memory.memory_decay_engine import MemoryDecayEngine
    from app.memory.belief_system import BeliefSystem
    from app.memory.memory_rewriter import MemoryRewriter
    from app.memory.identity_core import IdentityCore

    # PHASE 6 ADDITIONS
    from app.swarm.swarm_manager import SwarmManager

    # PHASE 7 ADDITIONS
    from app.learning.self_improvement_engine import SelfImprovementEngine
except ImportError:
    # Relative or local imports fallback
    try:
        from .awareness_engine import AwarenessEngine
        from .thought_generator import ThoughtGenerator
        from .attention_controller import AttentionController
        from cognition.goal_generator import GoalGenerator
        from cognition.opportunity_detector import OpportunityDetector
        from cognition.task_proposer import TaskProposer
        
        # PHASE 3 ADDITIONS
        from autonomy.planner_core import PlannerCore
        from autonomy.dependency_engine import DependencyEngine
        from autonomy.priority_scheduler import PriorityScheduler
        from autonomy.task_decomposer import TaskDecomposer
        from autonomy.execution_blueprint import ExecutionBlueprint

        # PHASE 4 ADDITIONS
        from world_interface.action_router import ActionRouter

        # PHASE 5 ADDITIONS
        from memory.living_memory_graph import LivingMemoryGraph
        from memory.memory_weighter import MemoryWeighter
        from memory.memory_decay_engine import MemoryDecayEngine
        from memory.belief_system import BeliefSystem
        from memory.memory_rewriter import MemoryRewriter
        from memory.identity_core import IdentityCore

        # PHASE 6 ADDITIONS
        from swarm.swarm_manager import SwarmManager

        # PHASE 7 ADDITIONS
        from learning.self_improvement_engine import SelfImprovementEngine
    except ImportError:
        # Absolute from root fallback
        from consciousness.awareness_engine import AwarenessEngine
        from consciousness.thought_generator import ThoughtGenerator
        from consciousness.attention_controller import AttentionController
        from cognition.goal_generator import GoalGenerator
        from cognition.opportunity_detector import OpportunityDetector
        from cognition.task_proposer import TaskProposer
        
        # PHASE 3 ADDITIONS
        from autonomy.planner_core import PlannerCore
        from autonomy.dependency_engine import DependencyEngine
        from autonomy.priority_scheduler import PriorityScheduler
        from autonomy.task_decomposer import TaskDecomposer
        from autonomy.execution_blueprint import ExecutionBlueprint

        # PHASE 4 ADDITIONS
        from world_interface.action_router import ActionRouter

        # PHASE 5 ADDITIONS
        from app.memory.living_memory_graph import LivingMemoryGraph
        from app.memory.memory_weighter import MemoryWeighter
        from app.memory.memory_decay_engine import MemoryDecayEngine
        from app.memory.belief_system import BeliefSystem
        from app.memory.memory_rewriter import MemoryRewriter
        from app.memory.identity_core import IdentityCore

        # PHASE 6 ADDITIONS
        from app.swarm.swarm_manager import SwarmManager

        # PHASE 7 ADDITIONS
        from app.learning.self_improvement_engine import SelfImprovementEngine

class CognitionLoop:
    """
    Continuous internal thinking loop of Bela.
    Runs independently of user input.
    """

    def __init__(self):
        self.awareness = AwarenessEngine()
        self.thinker = ThoughtGenerator()
        self.attention = AttentionController()

        # PHASE 2 ADDITIONS
        self.goal_generator = GoalGenerator()
        self.opportunity_detector = OpportunityDetector()
        self.task_proposer = TaskProposer()

        # PHASE 3 ADDITIONS
        self.planner = PlannerCore()
        self.dependency_engine = DependencyEngine()
        self.scheduler = PriorityScheduler()
        self.decomposer = TaskDecomposer()
        self.blueprint_builder = ExecutionBlueprint()

        # PHASE 4 ADDITIONS
        self.action_router = ActionRouter()

        # PHASE 5 ADDITIONS
        self.memory_graph = LivingMemoryGraph()
        self.memory_weighter = MemoryWeighter()
        self.memory_decay_engine = MemoryDecayEngine()
        self.belief_system = BeliefSystem()
        self.memory_rewriter = MemoryRewriter()
        self.identity_core = IdentityCore()

        # PHASE 6 ADDITIONS
        self.swarm_manager = SwarmManager()

        # PHASE 7 ADDITIONS
        self.learning_engine = SelfImprovementEngine()

        self.memory = []
        self.missions = []

    def run_once(self):
        # 1. Sense World / Gather Context
        context = self.awareness.get_context_snapshot(
            self.memory,
            self.missions
        )

        # 2. Internal Thought Synthesis & Focus Mapping (Phase 1)
        thoughts = self.thinker.generate(context)
        focus = self.attention.update_focus(thoughts)

        # 3. Goal Generation & Opportunity Audits (Phase 2)
        goals = self.goal_generator.generate_goals(thoughts, context)
        opportunities = self.opportunity_detector.detect(context, thoughts)
        tasks = self.task_proposer.propose_tasks(goals)

        # 4. Structured Dependency Planning & Blueprint Formulation (Phase 3)
        raw_plans = self.planner.create_plan(goals)
        plans_with_deps = self.dependency_engine.build_dependencies(raw_plans)
        scheduled_plans = self.scheduler.schedule(plans_with_deps)
        atomic_tasks = self.decomposer.decompose(scheduled_plans)
        execution_blueprint = self.blueprint_builder.build(scheduled_plans, atomic_tasks)

        # 5. Multi-Agent Swarm Debate & Consensus Decision (Phase 6)
        swarm_context = {
            "goals": goals,
            "blueprint": execution_blueprint,
            "system": context.get("system", {})
        }
        swarm_result = self.swarm_manager.process(swarm_context)
        consensus_decision = swarm_result["decision"]["decision"]

        # 6. Safe Controlled Execution via Permission Sandbox & Audit Logging (Phase 4)
        execution_results = []
        if consensus_decision == "APPROVE":
            for task in atomic_tasks:
                result = self.action_router.run(task)
                execution_results.append({
                    "task": task["task"],
                    "result": result,
                    "status": result.get("status", "unknown")
                })

                # PHASE 5 MEMORY HOOK
                # After every execution result, add to Living Memory Graph and weigh it
                memory_id = self.memory_graph.add_memory(
                    f"Executed task: '{task['task']}' with result status: {result.get('status', 'unknown')}",
                    "execution_result"
                )
                weight = self.memory_weighter.calculate_weight(str(result), None)
                self.memory_graph.nodes[memory_id]["strength"] = weight
        else:
            # Consensus did not approve automatic execution
            for task in atomic_tasks:
                blocked_res = {
                    "status": "blocked",
                    "reason": f"Execution halted by swarm consensus: {consensus_decision}"
                }
                execution_results.append({
                    "task": task["task"],
                    "result": blocked_res,
                    "status": "blocked"
                })
                
                # Still log the blocked attempt into memory graph
                memory_id = self.memory_graph.add_memory(
                    f"Blocked task execution: '{task['task']}' due to swarm status: {consensus_decision}",
                    "swarm_block"
                )
                self.memory_graph.nodes[memory_id]["strength"] = 0.3

        # Also store thoughts in memory graph with appropriate weights
        for thought in thoughts:
            tid = self.memory_graph.add_memory(thought, "thought")
            tw = self.memory_weighter.calculate_weight(thought, None)
            self.memory_graph.nodes[tid]["strength"] = tw

        # 7. Memory Evolution (Phase 5)
        # Apply gradual time decay
        self.memory_decay_engine.apply_decay(self.memory_graph)
        
        # Self-rewrite memory representations based on priority thresholds
        self.memory_rewriter.rewrite(self.memory_graph)

        # Update beliefs about the environment / user
        cpu = context.get("system", {}).get("cpu", 0)
        memory_usage = context.get("system", {}).get("memory", 0)
        self.belief_system.update_belief("system_cpu_stability", "stable" if cpu < 70 else "under_load", confidence=0.85)
        self.belief_system.update_belief("memory_pressure_state", "optimal" if memory_usage < 60 else "elevated", confidence=0.90)
        self.belief_system.update_belief("swarm_agreement_level", consensus_decision, confidence=0.95)
        
        for goal in goals:
            self.belief_system.update_belief(f"goal_necessity_{goal['type']}", f"Goal is {goal['priority']} priority due to: {goal['reason']}", confidence=0.95)

        # Evolve identity over time
        evolved_identity = self.identity_core.evolve_identity(self.memory_graph)

        # 8. Self-Improvement Learning Cycle (Phase 7)
        learning_results = self.learning_engine.learn(execution_results, context)

        # Incorporate learning optimization feedback into the belief system
        self.belief_system.update_belief("learning_reward_signal", f"{learning_results['reward']:.2f}", confidence=0.99)
        self.belief_system.update_belief("optimal_strategy_mode", learning_results["strategy"]["mode"], confidence=0.95)

        cognition_state = {
            "thoughts": thoughts,
            "focus": focus,
            "goals": goals,
            "opportunities": opportunities,
            "tasks": tasks,
            "planning": {
                "plans": scheduled_plans,
                "atomic_tasks": atomic_tasks,
                "blueprint": execution_blueprint
            },
            "swarm": swarm_result,
            "execution": {
                "results": execution_results
            },
            "memory_evolution": {
                "nodes": {nid: dict(node) for nid, node in self.memory_graph.nodes.items()},
                "edges": list(self.memory_graph.edges),
                "beliefs": {k: dict(v) for k, v in self.belief_system.beliefs.items()},
                "identity": dict(evolved_identity)
            },
            "learning_improvement": learning_results,
            "context": context
        }

        self.memory.append(cognition_state)

        return cognition_state

    def start(self, interval_seconds=5):
        print("🧠 Bela V7 Cognition Loop (Phase 7 Self-Improvement System) Started...")

        while True:
            state = self.run_once()

            print("\n" + "="*75)
            print("🧠 BELA INTERNAL COGNITIVE RUNTIME (V7 SELF-EVOLVING VIRTUAL BRAIN)")
            print("="*75)
            print(f"FOCUS: {state['focus']}")
            print("\nTHOUGHT DRIFT:")
            for t in state["thoughts"]:
                print(f"  - {t}")
            
            if state["goals"]:
                print("\n🎯 GOALS INGESTED:")
                for g in state["goals"]:
                    print(f"  [{g['type'].upper()}] {g['goal']} (Priority: {g['priority'].upper()})")
                    
            if state["opportunities"]:
                print("\n🔍 CONTEXT OPPORTUNITIES:")
                for o in state["opportunities"]:
                    print(f"  [{o['type'].upper()}] {o['opportunity']} -> Suggestion: {o['suggestion']}")

            planning_data = state["planning"]
            blueprint = planning_data["blueprint"]

            if blueprint["mission_plan"]:
                print("\n📋 MISSION PLANNING EXECUTION FLOW:")
                for idx, plan in enumerate(blueprint["mission_plan"]):
                    print(f"  {idx+1}. Goal: {plan['goal']} (Complexity: {plan['estimated_complexity']})")
                    print("     Dependencies:")
                    for dep in plan["dependencies"]:
                        dep_on = dep['depends_on'] if dep['depends_on'] else 'START'
                        print(f"       * {dep['step']} -> Depends on: {dep_on}")

            # Show Swarm Debate
            swarm_res = state["swarm"]
            print("\n🤖 SWARM DEBATE CHANNELS:")
            for arg in swarm_res["arguments"]:
                print(f"  [{arg['agent'].upper()}] Bias level: {arg['score']:.1f} => \"{arg['opinion']}\"")
            print(f"  Conflict check: positive/negative ratio is {swarm_res['resolution']['positive_count']}:{swarm_res['resolution']['negative_count']} ({swarm_res['resolution']['status']})")
            print(f"  Final Swarm Decision: {swarm_res['decision']['decision']} (Confidence: {swarm_res['decision']['confidence']:.2f})")

            if state["execution"]["results"]:
                print("\n⚙️ SAFE ENVIRONMENT EXECUTION RESULTS:")
                for idx, exec_entry in enumerate(state["execution"]["results"]):
                    task_name = exec_entry["task"]
                    res = exec_entry["result"]
                    status = res.get("status", "unknown").upper()
                    if status == "EXECUTED":
                        print(f"  [{idx+1:02d}] ✅ SUCCESS: '{task_name}'")
                        print(f"       Result: {res.get('result')}")
                    else:
                        print(f"  [{idx+1:02d}] ❌ BLOCKED: '{task_name}'")
                        print(f"       Reason: {res.get('reason')}")

            # Show Learning and Self-Improvement signals
            improvement = state["learning_improvement"]
            print("\n📈 PHASE 7 SELF-IMPROVEMENT LOOP:")
            print(f"  Performance Score: {improvement['analysis']['performance_score']:.2f} (Actions Analyzed: {improvement['analysis']['total_actions']})")
            print(f"  Reward Signal: {improvement['reward']:.2f}")
            print(f"  Behavioral Weight Settings:")
            for weight_key, weight_val in improvement["weights"].items():
                print(f"    * {weight_key}: {weight_val:.3f}")
            print(f"  Evolved Strategy Mode: {improvement['strategy']['mode'].upper()}")

            mem_evo = state["memory_evolution"]
            if mem_evo["nodes"]:
                print("\n🧠 LIVING MEMORY GRAPH NODES:")
                # Show up to 8 nodes to avoid output spam
                for nid, mem in list(mem_evo["nodes"].items())[-8:]:
                    print(f"  [{nid}] Type: {mem['type']} (Strength: {mem['strength']:.4f})")
                    print(f"      Text: {mem['text']}")

            if mem_evo["beliefs"]:
                print("\n🔮 BELIEF SYSTEM (AI OPINION LAYER):")
                for k, v in list(mem_evo["beliefs"].items())[:6]:
                    print(f"  * {k} => {v['value']} (Confidence: {v['confidence']:.2f})")

            identity = mem_evo["identity"]
            print(f"\n🧭 BELA IDENTITY CORE PROFILE:")
            print(f"  Personality: {identity['personality']}")
            print(f"  Long-Term Behavior: {identity['long_term_behavior']}")

            print(f"\nBLUEPRINT STATUS: {blueprint['status']} (Evolved Strategy Mode: {improvement['strategy']['mode'].upper()})")
            print("="*75)

            time.sleep(interval_seconds)
