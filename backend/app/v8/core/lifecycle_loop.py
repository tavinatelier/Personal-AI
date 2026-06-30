"""
Lifecycle Loop - Core Cognitive Processing Cycle (Bela-AI V8)
File: backend/app/v8/core/lifecycle_loop.py
"""

import time
import sys
import os

# Align paths
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Import all core modules with fallback support
try:
    from app.v8.core.cognitive_kernel import CognitiveKernel
    from app.v8.core.system_clock import SystemClock
    from app.v8.perception.input_stream import InputStream
    from app.v8.perception.context_stream import ContextStream
    from app.v8.perception.event_listener import EventListener
    from app.v8.cognition.decision_engine import DecisionEngine
    from app.v8.swarm.multi_agent_orchestrator import MultiAgentOrchestrator
    from app.v8.execution.execution_kernel import ExecutionKernel
    from app.v8.memory.global_memory_universe import GlobalMemoryUniverse
    from app.v8.memory.episodic_stream import EpisodicStream
    from app.v8.memory.identity_state import IdentityState
    from app.v8.safety.permission_os import PermissionOS
    from app.v8.learning.self_tuning_engine import SelfTuningEngine
    from app.v8.scheduler.autonomous_scheduler import AutonomousScheduler
except ImportError:
    try:
        from core.cognitive_kernel import CognitiveKernel
        from core.system_clock import SystemClock
        from perception.input_stream import InputStream
        from perception.context_stream import ContextStream
        from perception.event_listener import EventListener
        from cognition.decision_engine import DecisionEngine
        from swarm.multi_agent_orchestrator import MultiAgentOrchestrator
        from execution.execution_kernel import ExecutionKernel
        from memory.global_memory_universe import GlobalMemoryUniverse
        from memory.episodic_stream import EpisodicStream
        from memory.identity_state import IdentityState
        from safety.permission_os import PermissionOS
        from learning.self_tuning_engine import SelfTuningEngine
        from scheduler.autonomous_scheduler import AutonomousScheduler
    except ImportError:
        # Local direct imports fallback
        from cognitive_kernel import CognitiveKernel
        from system_clock import SystemClock
        from input_stream import InputStream
        from context_stream import ContextStream
        from event_listener import EventListener
        from decision_engine import DecisionEngine
        from multi_agent_orchestrator import MultiAgentOrchestrator
        from execution_kernel import ExecutionKernel
        from global_memory_universe import GlobalMemoryUniverse
        from episodic_stream import EpisodicStream
        from identity_state import IdentityState
        from permission_os import PermissionOS
        from self_tuning_engine import SelfTuningEngine
        from autonomous_scheduler import AutonomousScheduler

class LifecycleLoop:
    """
    Continuous perception-action-learning cycle of Bela V8.
    """

    def __init__(self):
        self.kernel = CognitiveKernel()
        self.clock = SystemClock()
        self.inputs = InputStream()
        self.context_stream = ContextStream()
        self.events = EventListener()
        self.decider = DecisionEngine()
        self.swarm = MultiAgentOrchestrator()
        self.executor = ExecutionKernel()
        self.memory = GlobalMemoryUniverse()
        self.episodes = EpisodicStream()
        self.identity = IdentityState()
        self.safety = PermissionOS()
        self.tuning_engine = SelfTuningEngine()
        self.scheduler = AutonomousScheduler()

        self.tick_counter = 0

    def perceive(self, input_event=None, system_state=None):
        """
        STAGE 1: Ingest active stream indicators and file/sensor buffers.
        """
        self.events.dispatch("LIFECYCLE_PERCEIVE_START", {"tick": self.tick_counter})
        
        if input_event:
            self.inputs.ingest("user_chat", input_event)
            
        pending_inputs = self.inputs.fetch_pending()
        return pending_inputs

    def build_context(self, perception_inputs):
        """
        STAGE 2: Poll telemetry and context stream and update Global Cognitive Kernel.
        """
        reality = self.context_stream.get_reality_context()
        memory_snapshot = self.memory.get_snapshot()
        
        # Combine everything into an enriched perception payload
        enriched = {
            "inputs": perception_inputs,
            "system": reality["system"],
            "environment": reality["environment"],
            "goals": self.memory.nodes,
            "tasks": self.scheduler.scheduled_queue
        }
        
        # Update centralized global state kernel
        self.kernel.update(enriched, memory_snapshot)
        self.events.dispatch("LIFECYCLE_CONTEXT_UPDATED", {"attention": self.kernel.attention_focus})
        
        return enriched

    def cognition_engine(self, context):
        """
        STAGE 3 + 4: THINK + PLAN. Formulate plans and hold swarm debates to elect candidates.
        """
        # Formulate candidate plan steps
        candidate_steps = self.decider.formulate_plan(context, context["inputs"])
        self.events.dispatch("LIFECYCLE_COGNITION_PLANNING", {"steps_formulated": len(candidate_steps)})

        # Multi-Agent Swarm Debate on the formulated candidate steps
        swarm_evaluation = self.swarm.process_debate(candidate_steps)
        self.events.dispatch("LIFECYCLE_SWARM_DEBATED", {
            "decision": swarm_evaluation["decision"]["decision"],
            "confidence": swarm_evaluation["decision"]["confidence"]
        })

        return {
            "candidates": candidate_steps,
            "swarm": swarm_evaluation
        }

    def safety_gate(self, plan_package):
        """
        STAGE 5: Route plan options through Sandbox Firewalls & human permission protocols.
        """
        candidates = plan_package["candidates"]
        swarm_decision = plan_package["swarm"]["decision"]

        executable, blocked = self.safety.process_and_gate_plans(candidates, swarm_decision)
        
        self.events.dispatch("LIFECYCLE_SAFETY_COMPLETED", {
            "executable_count": len(executable),
            "blocked_count": len(blocked)
        })

        return {
            "executable": executable,
            "blocked": blocked
        }

    def run_executions(self, safe_plan):
        """
        STAGE 6: Execute safe operations inside Virtual Sandbox cages.
        """
        results = []
        for step in safe_plan["executable"]:
            res = self.executor.run_task(step)
            results.append({
                "step": step,
                "result": res,
                "status": res.get("status", "unknown")
            })
            
            # Record execution trace node on reasoning graph
            self.decider.graph.mark_completed(step["id"])
            
            # Log successful operation into memory graph
            self.memory.add_node(
                text=f"Executed secure action: '{step['title']}' with result: {res.get('result', 'ok')}",
                memory_type="action_trace",
                strength=0.8
            )

        for step in safe_plan["blocked"]:
            results.append({
                "step": step,
                "status": "blocked",
                "result": {"status": "blocked", "reason": "Locked pending user approval gate."}
            })
            self.memory.add_node(
                text=f"Task blocked by PermissionOS: '{step['title']}'",
                memory_type="security_alert",
                strength=0.4
            )

        return results

    def run_learning(self, context, execution_results):
        """
        STAGE 7: Reinforce parameters using self-tuning engines and update behavior.
        """
        tuning_results = self.tuning_engine.tune(execution_results, context)
        self.memory.update_belief("learning_reward_signal", f"{tuning_results['reward']:.2f}", confidence=0.99)
        self.memory.update_belief("optimal_strategy_mode", tuning_results["strategy"]["mode"], confidence=0.95)
        
        self.events.dispatch("LIFECYCLE_LEARNING_COMPLETED", {
            "reward": tuning_results["reward"],
            "strategy": tuning_results["strategy"]["mode"]
        })

        return tuning_results

    def update_memory(self, context, execution_results, learning_results):
        """
        STAGE 8: Evolve memory representations, apply decay thresholds, update beliefs and adaptive traits.
        """
        # Save past episode inside rolling buffer
        self.episodes.record_episode(
            focus=self.kernel.attention_focus,
            thoughts=[step["title"] for step in context.get("inputs", [])],
            plans=execution_results,
            results=[r.get("status") for r in execution_results]
        )

        # Trigger scheduler periodic queues and background worker threads
        dispatch_info = self.scheduler.dispatch_due_tasks(self.tick_counter, self.memory, context)
        for d_task in dispatch_info["dispatched_tasks"]:
            # Run dispatched background job
            self.scheduler.mark_completed(d_task["id"])
            self.events.dispatch("SCHEDULER_JOB_FINISHED", {"task": d_task["title"]})

        # Evolve identity characteristics based on total actions and reward rates
        high_value_memories = len([nid for nid, node in self.memory.nodes.items() if node.get("strength", 0) > 0.7])
        self.identity.adapt_identity(high_value_memories, learning_results["reward"])

        self.events.dispatch("LIFECYCLE_MEMORY_EVOLVED", {
            "total_nodes": len(self.memory.nodes),
            "closeness": self.identity.closeness_rating
        })

        return self.memory.get_snapshot()

    def run_cycle(self, input_event=None, system_state=None):
        """
        Compiles the entire 8 stages of perception, action, learning and memory updates.
        """
        self.tick_counter += 1
        
        # 1. PERCEIVE
        inputs = self.perceive(input_event, system_state)

        # 2. INTERPRET CONTEXT
        context = self.build_context(inputs)

        # 3 + 4. THINK + PLAN (SWARM + DECISION)
        plan_package = self.cognition_engine(context)

        # 5. CHECK SAFETY (SECURITY & PERMISSION OS)
        safe_plan = self.safety_gate(plan_package)

        # 6. EXECUTE (SANDBOX EXECUTOR)
        execution_results = self.run_executions(safe_plan)

        # 7. LEARN (REINFORCEMENT & SELF-TUNING)
        learning_results = self.run_learning(context, execution_results)

        # 8. UPDATE MEMORY & IDENTITY
        evolved_memory = self.update_memory(context, execution_results, learning_results)

        # Regulate clock ticking delay recommendations
        clock_tick_info = self.clock.tick(active_state=(len(inputs) > 0))

        return {
            "tick": self.tick_counter,
            "kernel_focus": self.kernel.attention_focus,
            "inputs_processed": len(inputs),
            "decisions": plan_package,
            "safety": safe_plan,
            "executions": execution_results,
            "learning": learning_results,
            "memory": evolved_memory,
            "identity": {
                "personality": self.identity.personality,
                "behavior": self.identity.long_term_behavior,
                "closeness": self.identity.closeness_rating
            },
            "daemons_triggered": clock_tick_info
        }
