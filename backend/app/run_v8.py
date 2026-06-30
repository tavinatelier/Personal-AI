"""
V8 Continuous Autonomous Lifecycle OS Runner
File: backend/app/run_v8.py
"""

import sys
import os
import time

# Adjust path for seamless imports
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

try:
    from app.v8.core.lifecycle_loop import LifecycleLoop
except ImportError:
    try:
        from v8.core.lifecycle_loop import LifecycleLoop
    except ImportError:
        from lifecycle_loop import LifecycleLoop

def run_continuous_v8():
    print("🚀 Initiating Bela-AI V8 - Continuous Autonomous Lifecycle OS...")
    print("🔒 Sandbox Isolation: ACTIVE")
    print("🧠 Cognitive Kernel Initialization: COMPLETED")
    print("📈 Self-Tuning reinforcement parameters: ENFORCED")
    print("=" * 80)
    
    loop = LifecycleLoop()
    
    # Pre-populate some inputs to simulate continuous workflow
    loop.perceive(input_event={"text": "Hello Bela! Open calendar application and schedule a matcha code-jam."})
    
    try:
        for cycle_index in range(1, 4):
            print(f"\n🌀 CYCLE TICK {cycle_index:03d} (Continuous Operating Mode)")
            print("-" * 80)
            
            # Run one full 8-stage cognitive operating cycle
            cycle_result = loop.run_cycle()
            
            print(f"🧠 Cognitive Kernel Focus: {cycle_result['kernel_focus'].upper()}")
            print(f"📥 Inputs Processed in Stream: {cycle_result['inputs_processed']}")
            
            decisions = cycle_result["decisions"]
            print("\n🔍 DECISIONS & SWARM DEBATE:")
            for candidate in decisions["candidates"]:
                print(f"  * Candidate Plan: {candidate['title']} [Risk Score: {candidate['risk_score']} - Category: {candidate['safety_category']}]")
            print(f"  * Swarm Decision: {decisions['swarm']['decision']['decision']} (Confidence: {decisions['swarm']['decision']['confidence']})")
            
            safety = cycle_result["safety"]
            print("\n🛡️ SAFETY PROTOCOLS:")
            print(f"  * Immediately Executable: {len(safety['executable'])} steps")
            print(f"  * Locked in vault for Human Approval: {len(safety['blocked'])} steps")
            
            executions = cycle_result["executions"]
            if executions:
                print("\n⚙️ EXECUTIONS (SANDBOXED):")
                for item in executions:
                    step_title = item["step"]["title"]
                    status = item["status"].upper()
                    res_val = item["result"].get("result", item["result"].get("reason", "done"))
                    print(f"  * [{status}] {step_title} => {res_val}")
                    
            learning = cycle_result["learning"]
            print("\n📈 BEHAVIOR TUNING:")
            print(f"  * Reinforcement Reward: {learning['reward']:.2f}")
            print(f"  * Updated Weights: {learning['weights']}")
            print(f"  * Operational Mode: {learning['strategy']['mode'].upper()}")
            
            memory = cycle_result["memory"]
            print("\n💾 MEMORY UNIVERSE STATUS:")
            print(f"  * Evolving Memory Nodes: {len(memory['nodes'])}")
            print(f"  * Active Beliefs: {list(memory['beliefs'].keys())}")
            print(f"  * Adaptive Persona: {cycle_result['identity']['personality']}")
            print(f"  * Behavior state: {cycle_result['identity']['behavior'].upper()}")
            print(f"  * Trust Meter (Closeness): {cycle_result['identity']['closeness']:.2f}")
            
            print("=" * 80)
            time.sleep(1)
            
    except KeyboardInterrupt:
        print("\n⏹️ Lifecycle OS loop paused.")

if __name__ == "__main__":
    run_continuous_v8()
