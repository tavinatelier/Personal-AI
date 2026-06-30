import React, { useState } from "react";
import { motion } from "motion/react";
import { Users, Shield, Cpu, RefreshCw, Activity, CheckCircle, Zap, MessageSquare, AlertCircle } from "lucide-react";
import { SwarmAgent } from "../types";

interface AgentSwarmViewProps {
  agents: SwarmAgent[];
  onTriggerSimulation: () => void;
}

export default function AgentSwarmView({ agents, onTriggerSimulation }: AgentSwarmViewProps) {
  const [isSyncing, setIsSyncing] = useState(false);
  const [activeTab, setActiveTab] = useState<"agents" | "consensus" | "conflict">("agents");
  const [consensusResult, setConsensusResult] = useState<string>("CONSENSUS_STABLE");
  const [activeConflict, setActiveConflict] = useState<string | null>(null);

  const handleSync = () => {
    setIsSyncing(true);
    onTriggerSimulation();
    setTimeout(() => {
      setIsSyncing(false);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "thinking": return "text-purple-400 bg-purple-950/20 border-purple-500/20 animate-pulse";
      case "executing": return "text-pink-400 bg-pink-950/20 border-pink-500/20";
      case "optimizing": return "text-cyan-400 bg-cyan-950/20 border-cyan-500/20";
      case "idle": return "text-emerald-400 bg-emerald-950/20 border-emerald-500/20";
      default: return "text-slate-500 bg-slate-900/30 border-slate-800";
    }
  };

  const handleConsensusQuery = () => {
    setConsensusResult("CONSENSUS_CALCULATING...");
    setTimeout(() => {
      const results = [
        "DECISION APPROVED: Run localized task check [98.2% Agreement]",
        "DECISION APPROVED: Promote auto-discovered Chrome plugin adapter [87.5% Agreement]",
        "DECISION APPROVED: Self-heal port bind failure with switch_tool strategy [100% Agreement]"
      ];
      setConsensusResult(results[Math.floor(Math.random() * results.length)]);
    }, 1200);
  };

  const triggerConflict = () => {
    setActiveConflict("Memory Agent vs Optimizer Agent: Memory compression requested vs Live buffer stream conflict.");
    setTimeout(() => {
      setActiveConflict("RESOLVED BY ORCHESTRATOR: Prioritized Memory compilation, rescheduled secondary optimization cycle.");
    }, 3000);
  };

  return (
    <div id="agent-swarm-root" className="space-y-6">
      {/* Header and Sync Panel */}
      <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4 mb-4">
          <div>
            <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
              <Users className="w-5 h-5 text-cyan-400 animate-pulse" />
              SWARM INTELLIGENCE AGENT CLUSTER (V7 COOPERATIVE)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Bela deploys an 11-node specialized agent cluster to collaboratively parse situations, resolve conflicts, and reach strict consensus before acts.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleSync}
              disabled={isSyncing}
              className="bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white border border-cyan-500/25 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 shrink-0 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
              <span>Calibrate Agent Swarm</span>
            </button>
          </div>
        </div>

        {/* Inner Tabs */}
        <div className="flex border-b border-slate-900 pb-2 mb-4 gap-2">
          {[
            { id: "agents", label: "Agent Nodes Status", count: agents.length },
            { id: "consensus", label: "Consensus Engine", icon: CheckCircle },
            { id: "conflict", label: "Conflict Resolver", icon: AlertCircle }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-900/60"
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className="text-[9px] font-bold bg-slate-800 text-slate-400 px-1.5 py-0.2 rounded-full">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {activeTab === "agents" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {agents.map((agent) => (
              <motion.div
                key={agent.id}
                whileHover={{ y: -2 }}
                className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between min-h-[220px] relative overflow-hidden"
              >
                <div className="absolute right-3 top-3 text-2xl opacity-20">
                  {agent.avatarIcon}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[9px] font-mono font-bold bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                      {agent.id}
                    </span>
                    <span className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded border ${getStatusColor(agent.status)}`}>
                      {agent.status.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white">{agent.name}</h3>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold block mt-1 uppercase">
                    {agent.role}
                  </span>
                  
                  {agent.currentTask && (
                    <p className="text-[11px] text-slate-400 mt-2 leading-relaxed bg-slate-950/40 p-2 rounded border border-slate-900">
                      Task: {agent.currentTask}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-950/60 flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>Confidence Model</span>
                  <span className="text-white font-bold">{agent.confidence}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "consensus" && (
          <div className="space-y-4">
            <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl flex flex-col md:flex-row gap-6 justify-between items-center">
              <div className="space-y-2 max-w-xl">
                <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                  Consensus Mechanism: Paxos/Raft Collaborative Agent Matrix
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Before issuing a tool invocation, creating a file, or running terminal commands, the 11 active sub-agents execute a parallel vote. Any safety breach or performance conflict triggers a vote reject.
                </p>
              </div>

              <button
                onClick={handleConsensusQuery}
                className="bg-pink-500/15 text-pink-400 hover:bg-pink-500 hover:text-white border border-pink-500/25 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all shrink-0"
              >
                Trigger Voting Consensus
              </button>
            </div>

            <div className="bg-black/70 border border-slate-900 rounded-2xl p-5 font-mono text-xs text-slate-400 space-y-3">
              <div className="flex items-center gap-2 text-white font-bold">
                <Activity className="w-4 h-4 text-pink-500 animate-pulse" />
                <span>Live Swarm Voting State</span>
              </div>
              
              <div className="border-t border-slate-900 pt-3 text-[11px] space-y-1 text-slate-500">
                <p>• Orchestrator Agent ── [VOTED YES]</p>
                <p>• Planner Agent ── [VOTED YES]</p>
                <p>• Memory Agent ── [VOTED YES]</p>
                <p>• Executor Agent ── [VOTED STALL/AWAITING DEPENDENCY]</p>
                <p>• Optimizer Agent ── [VOTED YES]</p>
              </div>

              <div className="bg-slate-950 border border-slate-850 p-3 rounded-lg flex items-center justify-between gap-4 mt-4">
                <span className="text-slate-400 font-bold">RESULT:</span>
                <span className="text-pink-400 font-bold">{consensusResult}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "conflict" && (
          <div className="space-y-4">
            <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl flex flex-col md:flex-row gap-6 justify-between items-center">
              <div className="space-y-2 max-w-xl">
                <span className="text-[10px] font-mono text-pink-400 font-bold uppercase tracking-wider block">
                  Autonomous Conflict Resolution Engine
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Conflicting objectives between sub-agents are arbitrated by the Orchestrator. Issues usually stem from memory prioritization limits or concurrent resource locks.
                </p>
              </div>

              <button
                onClick={triggerConflict}
                className="bg-amber-500/15 text-amber-400 hover:bg-amber-500 hover:text-white border border-amber-500/25 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all shrink-0"
              >
                Simulate Conflict Triggers
              </button>
            </div>

            <div className="bg-black/70 border border-slate-900 rounded-2xl p-5 font-mono text-xs text-slate-400 space-y-3">
              <div className="flex items-center gap-2 text-white font-bold">
                <Shield className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Arbitration Telemetry Log</span>
              </div>

              <div className="bg-slate-950 border border-slate-850 p-3 rounded-lg text-slate-400 text-[11px] leading-relaxed">
                {activeConflict ? (
                  <p className="text-amber-400 font-bold animate-pulse">{activeConflict}</p>
                ) : (
                  <p className="text-slate-600">No active conflict logs found. Swarm system is stable and locked.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
