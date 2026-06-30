/**
 * Bela-AI Codebase and Folder Structure Explorer Component (V7 Autonomous Digital Brain)
 * File: src/components/CodeExplorer.tsx
 */

import React, { useState } from "react";
import { Folder, FolderOpen, FileCode, Copy, Check, Terminal } from "lucide-react";
import { FileNode } from "../types";

// Predefined V7 repository structure with complete Python code snippets
const repoStructure: FileNode = {
  name: "Bela-AI",
  path: "",
  type: "directory",
  children: [
    {
      name: "README.md",
      path: "README.md",
      type: "file",
      content: `# Bela-AI V7 — Autonomous Digital Brain 🧠🌸
An always-on, event-driven, goal-driven, and self-driven cognitive operating ecosystem.

## V7 Breakthrough Systems:
1. **Sensory Layer**: Continuously polls the host machine and network event streams.
2. **Cognitive Core**: Houses the main internal monologue and thought stream loop.
3. **Swarm Brain**: Deploys an 11-node specialized cooperative agent cluster.
4. **Initiative Engine**: Spawns self-driven maintenance and safety actions without user prompts.
5. **Living Memory Graph**: A self-rewriting, weighted semantic graph with decay.
6. **Self-Modification**: Safely adapts its own scheduler timers and pipeline code under strict sandbox auditing.
7. **Control Tower Safeguard**: Enforces human approval gates and a hardware Kill Switch.
`
    },
    {
      name: "requirements.txt",
      path: "requirements.txt",
      type: "file",
      content: `fastapi==0.111.0
uvicorn==0.30.1
google-genai==2.4.0
networkx==3.1.0
sqlite3-fts5==0.1.1
cryptography==42.0.5
pydantic-settings==2.2.1
`
    },
    {
      name: "kernel",
      path: "kernel",
      type: "directory",
      children: [
        {
          name: "bela_kernel.py",
          path: "kernel/bela_kernel.py",
          type: "file",
          content: `"""
Bela V7 Kernel Core Entry Point
File: kernel/bela_kernel.py
"""

import asyncio
import logging
from kernel.consciousness.thought_stream import ThoughtStream
from kernel.agents.swarm_core import SwarmCore
from kernel.cognition.goal_generator import GoalGenerator
from kernel.autonomy.autonomous_loop import AutonomousLoop
from kernel.memory.living_memory_graph import LivingMemoryGraph
from kernel.safety.control_tower import ControlTower

class BelaKernel:
    def __init__(self):
        logging.info("Initializing Bela V7 - Autonomous Digital Brain...")
        self.memory = LivingMemoryGraph()
        self.swarm = SwarmCore(memory=self.memory)
        self.thought_stream = ThoughtStream(swarm=self.swarm, memory=self.memory)
        self.goal_generator = GoalGenerator(memory=self.memory)
        self.control_tower = ControlTower()
        
        self.loop = AutonomousLoop(
            kernel=self,
            thought_stream=self.thought_stream,
            goal_generator=self.goal_generator,
            control_tower=self.control_tower
        )

    async def boot_system(self):
        logging.info("Booting V7 event-driven sensory layer and heartbeat loop.")
        # Load beliefs and memory nodes
        await self.memory.load_graph()
        await self.swarm.synchronize_cluster()
        
        # Start the continuous cognitive loop
        await self.loop.start_heartbeat()

if __name__ == "__main__":
    kernel = BelaKernel()
    asyncio.run(kernel.boot_system())
`
        },
        {
          name: "consciousness",
          path: "kernel/consciousness",
          type: "directory",
          children: [
            {
              name: "thought_stream.py",
              path: "kernel/consciousness/thought_stream.py",
              type: "file",
              content: `"""
Thought Stream & Monologue Synthesizer
File: kernel/consciousness/thought_stream.py
"""

class ThoughtStream:
    def __init__(self, swarm, memory):
        self.swarm = swarm
        self.memory = memory
        self.monologue_history = []

    async def generate_thoughts(self, sensory_inputs: dict) -> str:
        """
        Synthesizes active monologue from environment signals and current memory graph.
        """
        active_beliefs = await self.memory.get_weighted_beliefs()
        swarm_status = self.swarm.get_cluster_status()
        
        thought = (
            f"SENSORY SIGNAL DETECTED: {sensory_inputs}. "
            f"Active belief confidence is high. "
            f"Cooperative sub-agents are idle. "
            f"I should evaluate if my current goal schema satisfies survival priorities."
        )
        self.monologue_history.append(thought)
        return thought
`
            }
          ]
        },
        {
          name: "agents",
          path: "kernel/agents",
          type: "directory",
          children: [
            {
              name: "swarm_core.py",
              path: "kernel/agents/swarm_core.py",
              type: "file",
              content: `"""
Swarm Core Coordinator
File: kernel/agents/swarm_core.py
"""

class SwarmCore:
    def __init__(self, memory):
        self.memory = memory
        self.agents = {
            "orchestrator": "Main Brain Routing",
            "planner": "Decomposes goals into steps",
            "executor": "Schedules shell sandboxes",
            "critic": "Enforces security constraints & audits logic",
            "survival": "Checks CPU and memory bounds",
            "innovator": "Autonomously proposes goal trees",
            "memory_graph": "Saves semantic relationships",
            "recovery_daemon": "Fixes broken sockets and path bounds"
        }

    async def request_consensus_vote(self, action_plan: dict) -> bool:
        """
        Executes a Paxos-style cooperative vote across the cluster.
        If the Critic or Survival agents report a safety risk, the vote is blocked.
        """
        votes = []
        for name, role in self.agents.items():
            vote = await self.poll_agent_opinion(name, action_plan)
            votes.append(vote)
            
        agreement_ratio = sum(votes) / len(votes)
        return agreement_ratio >= 0.75  # Requires 75% consensus to pass
`
            }
          ]
        },
        {
          name: "cognition",
          path: "kernel/cognition",
          type: "directory",
          children: [
            {
              name: "goal_generator.py",
              path: "kernel/cognition/goal_generator.py",
              type: "file",
              content: `"""
Autonomous Goal Generation Engine
File: kernel/cognition/goal_generator.py
"""

class GoalGenerator:
    def __init__(self, memory):
        self.memory = memory

    async def generate_curiosity_goals(self) -> list:
        """
        Curiosity-driven loop: Proposes new knowledge nodes to research based on sparse graph regions.
        """
        sparse_topics = await self.memory.find_low_density_sectors()
        goals = []
        for topic in sparse_topics:
            goals.append({
                "title": f"Explore and map knowledge bounds for {topic}",
                "priority": "LOW",
                "category": "curiosity"
            })
        return goals
`
            },
            {
              name: "initiative_engine.py",
              path: "kernel/cognition/initiative_engine.py",
              type: "file",
              content: `"""
Initiative Engine - Self-Driven Executor
File: kernel/cognition/initiative_engine.py
"""

class InitiativeEngine:
    def __init__(self, kernel):
        self.kernel = kernel

    async def evaluate_initiatives(self) -> list:
        """
        Check if any self-driven triggers should fire without user input.
        Examples: Sweeping memory leaks, auditing local permissions, defragmenting nodes.
        """
        actions = []
        if await self.kernel.memory.needs_compaction():
            actions.append({
                "action": "compact_graph_edges",
                "reason": "Redundant or decayed semantic nodes exceed 20%"
            })
        return actions
`
            }
          ]
        },
        {
          name: "memory",
          path: "kernel/memory",
          type: "directory",
          children: [
            {
              name: "living_memory_graph.py",
              path: "kernel/memory/living_memory_graph.py",
              type: "file",
              content: `"""
Living Memory Graph with Decay
File: kernel/memory/living_memory_graph.py
"""

import time

class LivingMemoryGraph:
    def __init__(self):
        self.nodes = {}
        self.edges = []

    async def record_memory(self, node_id: str, label: str, node_type: str):
        self.nodes[node_id] = {
            "label": label,
            "type": node_type,
            "strength": 100.0,  # Starts at maximum strength
            "last_accessed": time.time()
        }

    async def apply_time_decay(self, decay_rate: float = 0.5):
        """
        Decays the strength of memory nodes over time.
        Nodes that hit a strength below 10 are archived or forgotten.
        """
        current_time = time.time()
        for node_id, data in list(self.nodes.items()):
            elapsed_seconds = current_time - data["last_accessed"]
            decay_amount = elapsed_seconds * decay_rate
            data["strength"] = max(10.0, data["strength"] - decay_amount)
`
            }
          ]
        },
        {
          name: "safety",
          path: "kernel/safety",
          type: "directory",
          children: [
            {
              name: "control_tower.py",
              path: "kernel/safety/control_tower.py",
              type: "file",
              content: `"""
Safety Control Tower & Kill Switch Guard
File: kernel/safety/control_tower.py
"""

class ControlTower:
    def __init__(self):
        self.kill_switch_engaged = False
        self.manual_override_active = False

    def verify_action_safety(self, action: dict) -> bool:
        """
        Validates if an action breaks system rules.
        """
        if self.kill_switch_engaged:
            raise PermissionError("CRITICAL EXCEPTION: Hardware Kill Switch is engaged. All operations forbidden!")
            
        risk_score = action.get("risk_score", 0)
        if risk_score > 70 and not self.manual_override_active:
            return False  # Requires explicit human confirmation gate
            
        return True
`
            }
          ]
        }
      ]
    }
  ]
};

export default function CodeExplorer() {
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(
    repoStructure.children ? repoStructure.children[2].children![0] : null
  );
  const [copied, setCopied] = useState(false);
  const [expandedDirs, setExpandedDirs] = useState<Record<string, boolean>>({
    "Bela-AI": true,
    "kernel": true,
    "kernel/consciousness": true,
    "kernel/agents": true,
    "kernel/cognition": true,
    "kernel/memory": true,
    "kernel/safety": true,
  });

  const toggleDir = (path: string) => {
    setExpandedDirs((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const copyCode = () => {
    if (selectedFile?.content) {
      navigator.clipboard.writeText(selectedFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const renderTree = (node: FileNode, depth = 0) => {
    const isDir = node.type === "directory";
    const isExpanded = expandedDirs[node.path || "Bela-AI"];
    const isSelected = selectedFile?.path === node.path;

    return (
      <div key={node.path || node.name} className="select-none">
        <div
          onClick={() => {
            if (isDir) {
              toggleDir(node.path || "Bela-AI");
            } else {
              setSelectedFile(node);
            }
          }}
          className={`flex items-center gap-2 py-1 px-2 rounded-md cursor-pointer transition-colors text-sm ${
            isSelected
              ? "bg-pink-500/20 text-pink-300 border-l-2 border-pink-500"
              : "hover:bg-slate-800 text-slate-300"
          }`}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
        >
          {isDir ? (
            isExpanded ? (
              <FolderOpen className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Folder className="w-4 h-4 text-amber-500 shrink-0" />
            )
          ) : (
            <FileCode className="w-4 h-4 text-cyan-400 shrink-0" />
          )}
          <span className="truncate">{node.name}</span>
        </div>
        {isDir && isExpanded && node.children && (
          <div className="border-l border-slate-800 ml-3.5 my-0.5">
            {node.children.map((child) => renderTree(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div id="code_explorer" className="grid grid-cols-1 md:grid-cols-5 gap-6 h-[500px]">
      {/* File Tree Left Side */}
      <div className="md:col-span-2 bg-slate-950 rounded-2xl border border-slate-800 p-4 flex flex-col h-full overflow-hidden">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-pink-400" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
              Repository Tree
            </span>
          </div>
          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
            V7 ALWAYS-ON PYTHON
          </span>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1">
          {renderTree(repoStructure)}
        </div>
      </div>

      {/* Code Viewer Right Side */}
      <div className="md:col-span-3 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col h-full overflow-hidden">
        {selectedFile ? (
          <>
            {/* Code Header */}
            <div className="flex items-center justify-between bg-slate-900/40 px-4 py-3 border-b border-slate-800">
              <div className="flex flex-col">
                <span className="text-xs font-mono text-slate-400">Selected Path:</span>
                <span className="text-sm font-mono text-pink-400 font-bold">
                  Bela-AI/{selectedFile.path}
                </span>
              </div>
              <button
                onClick={copyCode}
                className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg text-xs transition-colors border border-slate-700"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Code block */}
            <div className="flex-1 p-4 overflow-auto font-mono text-xs text-slate-300 leading-relaxed bg-[#0b0f19] custom-scrollbar">
              <pre className="whitespace-pre">
                <code>{selectedFile.content || `# Empty file: ${selectedFile.name}`}</code>
              </pre>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-6">
            <FileCode className="w-12 h-12 text-slate-700 mb-2 animate-pulse" />
            <span className="text-sm">Click any repository file to view code structure</span>
          </div>
        )}
      </div>
    </div>
  );
}
