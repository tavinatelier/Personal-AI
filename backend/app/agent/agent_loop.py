"""
Bela-AI V4 Agent Loop: Master Agent Loop
Coordinated system loop tying Observe, Think, Act, Reflect, and Memory Update sequences together.
"""

from typing import Dict, Any, List
import time

from app.agent.observe import observe_engine
from app.agent.think import think_engine
from app.agent.act import act_engine
from app.agent.reflect import reflect_engine
from app.agent.reflection_engine import reflection_engine

class MasterAgentLoop:
    def __init__(self):
        self.is_running = True
        self.loop_count = 0

    def run_single_iteration(self, user_input: str, task_state: Dict[str, Any], memory_context: Dict[str, Any], plugin_states: Dict[str, bool]) -> Dict[str, Any]:
        """
        Runs one unified V4 loop:
        OBSERVE -> THINK -> PLAN -> ACT -> REFLECT -> MEMORY UPDATE
        """
        self.loop_count += 1
        
        # 1. Observe
        observation = observe_engine.gather_active_context(user_input, task_state, memory_context)
        
        # 2. Think
        reasoning_chain = think_engine.formulate_reasoning_chain(observation)
        plan_steps = reasoning_chain[-1].get("steps", [])
        
        # 3. Act
        action_outcomes = act_engine.execute_plan(plan_steps, plugin_states)
        
        # 4. Reflect
        reflection_report = reflect_engine.evaluate_outcomes(action_outcomes)
        
        # 5. Reflection Engine fine-tuning
        for outcome in action_outcomes:
            if not outcome.get("success", True):
                reflection_engine.self_reflect(
                    outcome.get("step_title"), 
                    outcome.get("state"), 
                    outcome.get("error", "")
                )
                
        # 6. Memory Update Recommendation
        memory_updates = []
        if plan_steps and user_input:
            memory_updates.append({
                "fact": f"Senpai asked to execute sequence: '{user_input}'",
                "importance_score": 0.8
            })

        return {
            "loop_iteration": self.loop_count,
            "observation": observation,
            "reasoning_chain": reasoning_chain,
            "action_outcomes": action_outcomes,
            "reflection_report": reflection_report,
            "memory_updates": memory_updates,
            "lessons_learned_count": len(reflection_engine.lessons_learned)
        }

master_agent_loop = MasterAgentLoop()
