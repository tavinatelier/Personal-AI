import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Cpu, Activity, Shield, HardDrive, Terminal, RefreshCw, Layers, Zap,
  AlertTriangle, Power, ShieldAlert, CheckCircle, Database, HelpCircle, 
  Brain, Sparkles, TrendingUp, Compass, Plus, Trash2, Sliders, ArrowRight
} from "lucide-react";
import { GlobalContextReality, HeartbeatState, BrainBelief, InitiativeTask, SystemOpportunity, EvolutionStrategy } from "../types";

interface SystemHealthMonitorProps {
  reality: GlobalContextReality;
  activeMissionTitle: string;
  activeGoalCount: number;
  heartbeat: HeartbeatState;
  beliefs: BrainBelief[];
  initiatives: InitiativeTask[];
  opportunities: SystemOpportunity[];
  strategies: EvolutionStrategy[];
  onToggleHeartbeat: () => void;
  onToggleKillSwitch: () => void;
  onToggleOverride: () => void;
  onAddBelief: (premise: string, confidence: number, source: string) => void;
  onTriggerInitiative: (category: 'system_optimization' | 'memory_cleanup' | 'security_audit' | 'knowledge_enrichment' | 'plugin_calibration') => void;
  onActUponOpportunity: (id: string) => void;
  onDismissOpportunity: (id: string) => void;
}

export default function SystemHealthMonitor({
  reality,
  activeMissionTitle,
  activeGoalCount,
  heartbeat,
  beliefs,
  initiatives,
  opportunities,
  strategies,
  onToggleHeartbeat,
  onToggleKillSwitch,
  onToggleOverride,
  onAddBelief,
  onTriggerInitiative,
  onActUponOpportunity,
  onDismissOpportunity
}: SystemHealthMonitorProps) {
  const [beliefInput, setBeliefInput] = useState("");
  const [beliefConfidence, setBeliefConfidence] = useState(85);
  const [beliefSource, setBeliefSource] = useState("user_observation");
  const [isSpawningInitiative, setIsSpawningInitiative] = useState(false);

  const getPhaseColor = (phase: HeartbeatState['activePhase'], current: HeartbeatState['activePhase']) => {
    if (heartbeat.killSwitchEngaged) return "bg-red-500/10 text-red-500 border-red-500/30";
    if (phase === current) {
      switch (phase) {
        case "PERCEIVE": return "bg-blue-500/20 text-blue-400 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.3)] animate-pulse";
        case "INTERPRET_CONTEXT": return "bg-cyan-500/20 text-cyan-400 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] animate-pulse";
        case "THINK": return "bg-purple-500/20 text-purple-400 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)] animate-pulse";
        case "PLAN": return "bg-amber-500/20 text-amber-400 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.3)] animate-pulse";
        case "CHECK_SAFETY": return "bg-rose-500/20 text-rose-400 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.3)] animate-pulse";
        case "EXECUTING": return "bg-emerald-500/20 text-emerald-400 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)] animate-pulse";
        case "LEARNING": return "bg-indigo-500/20 text-indigo-400 border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.3)] animate-pulse";
        case "UPDATE_MEMORY": return "bg-pink-500/20 text-pink-400 border-pink-500/50 shadow-[0_0_15px_rgba(236,72,153,0.3)] animate-pulse";
        default: return "bg-slate-800 text-slate-300 border-slate-700";
      }
    }
    return "bg-slate-900/60 text-slate-500 border-slate-800 hover:text-slate-300 transition-all";
  };

  const handleBeliefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!beliefInput.trim()) return;
    onAddBelief(beliefInput, beliefConfidence, beliefSource);
    setBeliefInput("");
  };

  const handleInitiativeTrigger = (category: any) => {
    setIsSpawningInitiative(true);
    onTriggerInitiative(category);
    setTimeout(() => {
      setIsSpawningInitiative(false);
    }, 1000);
  };

  return (
    <div id="v7-brain-monitor" className="space-y-6">
      
      {/* V8 Core Header */}
      <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-40 bg-gradient-to-l from-cyan-500/5 to-transparent pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-5 mb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-mono font-bold px-2 py-0.5 rounded-md shadow-md animate-pulse">
                V8 LIFECYCLE OS
              </span>
              <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
                <Brain className="w-5 h-5 text-cyan-400" />
                CONTINUOUS AUTONOMOUS LIFECYCLE OS CONTROL TOWER
              </h2>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
              Bela V8 operates as an always-on continuous lifecycle operating loop. She processes perception streams, adapts cognitive contexts, resolves swarm debates, and triggers sandboxed executions with self-tuning reinforcement feedback.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className={`flex items-center gap-1.5 border px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold ${
              heartbeat.killSwitchEngaged 
                ? "bg-red-500/10 text-red-400 border-red-500/30 animate-pulse" 
                : heartbeat.isActive 
                ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" 
                : "bg-slate-900 text-slate-400 border-slate-800"
            }`}>
              <Activity className={`w-4 h-4 ${heartbeat.isActive && !heartbeat.killSwitchEngaged ? "animate-pulse" : ""}`} />
              CORE STATUS: {heartbeat.killSwitchEngaged ? "CRITICAL HALT" : heartbeat.isActive ? "STABLE LOOPING" : "STANDBY"}
            </span>
          </div>
        </div>

        {/* Global Reality Frame */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-black/40 border border-slate-900 p-4 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
                Active Directive & Swarm State
              </span>
              <p className="text-xs text-white font-bold leading-relaxed">
                Specialized Swarm addressing: <span className="text-pink-400 font-mono">"{activeMissionTitle}"</span>
              </p>
            </div>
            <div className="mt-2 text-[11px] text-slate-400 font-mono flex items-center gap-3">
              <span>Goals Locked: <span className="text-cyan-400 font-bold">{activeGoalCount}</span></span>
              <span>•</span>
              <span>Heartbeat Pulse: <span className="text-purple-400 font-bold">{heartbeat.pulseIntervalMs}ms</span></span>
              <span>•</span>
              <span>Cycles run: <span className="text-pink-400 font-bold">{heartbeat.totalCycles}</span></span>
            </div>
          </div>

          <div className="bg-black/40 border border-slate-900 p-4 rounded-2xl flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                System Interface Gateway
              </span>
              <div className="flex gap-2.5">
                <span className={`text-[9px] font-mono font-bold px-2.5 py-1 rounded border ${
                  reality.systemState.safetyLevel.includes("MAXIMUM") 
                    ? "bg-emerald-950/20 text-emerald-400 border-emerald-500/20" 
                    : "bg-amber-950/20 text-amber-400 border-amber-500/20"
                }`}>
                  {reality.systemState.safetyLevel}
                </span>
                <span className="text-[9px] font-mono font-bold bg-cyan-950/20 text-cyan-400 border border-cyan-500/20 px-2.5 py-1 rounded">
                  SANDBOX EXECUTION: LIVE
                </span>
              </div>
            </div>

            {/* Kill Switch HUD controller */}
            <div className="flex gap-2">
              <button
                onClick={onToggleOverride}
                className={`px-3 py-2 rounded-xl text-xs font-mono font-bold uppercase border transition-all flex items-center gap-1.5 ${
                  heartbeat.manualOverrideActive
                    ? "bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.15)]"
                    : "bg-slate-900/60 text-slate-500 border-slate-800 hover:text-slate-300"
                }`}
                title="Bypasses automatic safeguard confirmations if verified safe"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>OVERRULE</span>
              </button>

              <button
                onClick={onToggleKillSwitch}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(239,68,68,0.1)] ${
                  heartbeat.killSwitchEngaged
                    ? "bg-emerald-500 text-white hover:bg-emerald-600 border border-emerald-500"
                    : "bg-red-500 text-white hover:bg-red-600 border border-red-500 animate-pulse"
                }`}
              >
                <Power className="w-3.5 h-3.5" />
                <span>{heartbeat.killSwitchEngaged ? "ACTIVATE SYSTEM" : "KILL SWITCH"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* V8 KEY SYSTEM 1: ALWAYS-ON COGNITIVE HEARTBEAT LOOP */}
      <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
            <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-300">
              V8 Always-Running Cognition Loop Timeline
            </h3>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
            <span>Last iteration pulse:</span>
            <span className="text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-800 font-bold">{heartbeat.lastPulseTimestamp}</span>
          </div>
        </div>

        {/* Phase Timeline pipeline */}
        {heartbeat.killSwitchEngaged ? (
          <div className="bg-red-950/15 border border-red-500/20 rounded-2xl p-6 text-center space-y-2">
            <ShieldAlert className="w-8 h-8 text-red-400 mx-auto animate-bounce" />
            <h4 className="text-sm font-bold font-mono text-red-400 uppercase">Emergency Stop Engaged (System Quarantined)</h4>
            <p className="text-xs text-slate-400 max-w-xl mx-auto font-mono">
              The continuous cognitive heartbeat loop has been decoupled by administrator override. All active sub-agent threads are frozen. Press the "ACTIVATE SYSTEM" power button to restore cognitive flow.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {[
              { id: 'PERCEIVE', label: '1. Perceive', desc: 'Ingests input & sensor streams' },
              { id: 'INTERPRET_CONTEXT', label: '2. Context', desc: 'Syncs reality context metrics' },
              { id: 'THINK', label: '3. Think Swarm', desc: 'Debates agent swarm consensus' },
              { id: 'PLAN', label: '4. Plan Steps', desc: 'Decomposes plans into tasks' },
              { id: 'CHECK_SAFETY', label: '5. Safety Gate', desc: 'Enforces sandbox Risk Firewalls' },
              { id: 'EXECUTING', label: '6. Run Actions', desc: 'Triggers sandboxed executions' },
              { id: 'LEARNING', label: '7. Learn Loop', desc: 'Tunes behavior with rewards' },
              { id: 'UPDATE_MEMORY', label: '8. Memory Graph', desc: 'Evolves cognitive index weights' }
            ].map((phase, idx) => (
              <div 
                key={phase.id}
                className={`p-3.5 rounded-2xl border text-center flex flex-col justify-between min-h-[105px] ${getPhaseColor(phase.id as any, heartbeat.activePhase)}`}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold block uppercase mb-1 tracking-tight">
                    {phase.label}
                  </span>
                  <p className="text-[9px] text-slate-400 leading-tight">
                    {phase.desc}
                  </p>
                </div>
                {heartbeat.activePhase === phase.id && (
                  <span className="text-[8px] font-mono font-bold uppercase bg-cyan-500 text-white px-1.5 py-0.2 rounded-full mx-auto block mt-2 animate-bounce">
                    ACTIVE PULSE
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: INITIATIVE ENGINE & STRATEGY EVOLUTION */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* V7 KEY SYSTEM 2: INITIATIVE ENGINE */}
          <div className="bg-slate-900/30 border border-slate-800/80 p-5 rounded-3xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-900 pb-3">
              <div>
                <span className="text-xs font-bold font-mono text-slate-300 flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-emerald-400" />
                  SELF-DRIVEN INITIATIVE ENGINE
                </span>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                  Task triggers launched by Bela autonomously without user prompts.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "Memory Sweep", cat: "memory_cleanup" },
                  { label: "Security Audit", cat: "security_audit" },
                  { label: "Optimize Connectors", cat: "system_optimization" }
                ].map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleInitiativeTrigger(item.cat)}
                    disabled={isSpawningInitiative || heartbeat.killSwitchEngaged}
                    className="text-[9px] bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white border border-emerald-500/20 px-2.5 py-1.5 rounded-lg font-mono font-bold transition-all disabled:opacity-40"
                  >
                    + {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
              {initiatives.map((task) => (
                <div key={task.id} className="bg-black/40 border border-slate-950 p-3.5 rounded-xl space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-mono font-bold bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                        {task.id}
                      </span>
                      <span className="text-xs font-bold text-white leading-none">
                        {task.title}
                      </span>
                    </div>
                    <span className="text-[9px] text-emerald-400 font-mono bg-emerald-950/20 border border-emerald-500/20 px-2 py-0.2 rounded uppercase">
                      {task.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>Initiator Agent: <span className="text-pink-400 font-bold">{task.initiatedBy}</span></span>
                    <span>Launched: {task.timestamp}</span>
                  </div>

                  <p className="text-[11px] text-slate-400 bg-slate-950/50 border border-slate-900/60 p-2 rounded-lg font-mono">
                    <span className="text-emerald-500 font-bold">Log: </span>{task.output}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* V7 KEY SYSTEM 3: SELF-MODIFICATION & DYNAMIC EVOLUTION */}
          <div className="bg-slate-900/30 border border-slate-800/80 p-5 rounded-3xl space-y-4">
            <div className="border-b border-slate-900 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold font-mono text-slate-300 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-indigo-400" />
                  SELF-MODIFICATION & STRATEGY EVOLUTION
                </span>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                  Logs showing mutation adjustments made autonomously to her own scheduler or scorer code.
                </p>
              </div>
              <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-mono font-bold">
                AUDITED BY CRITIC
              </span>
            </div>

            <div className="space-y-3">
              {strategies.map((strat) => (
                <div key={strat.id} className="bg-black/30 border border-slate-900 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-xl">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-white font-mono">{strat.strategyName}</h4>
                      <span className="text-[8px] font-mono text-slate-500 uppercase">→ {strat.targetPipeline}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-mono">
                      Rule: {strat.modificationRule}
                    </p>
                  </div>

                  <div className="shrink-0 text-right space-y-1.5 font-mono text-[10px]">
                    <span className="text-indigo-400 font-bold bg-indigo-950/20 border border-indigo-500/20 px-2 py-0.5 rounded block text-center">
                      {strat.performanceDelta}
                    </span>
                    <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950/10 border border-emerald-500/10 px-2 py-0.5 rounded block text-center">
                      {strat.safetySandboxState.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: OPPORTUNITY DETECTOR & BELIEF SYSTEM */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* V7 KEY SYSTEM 4: OPPORTUNITY DETECTOR */}
          <div className="bg-slate-900/30 border border-slate-800/80 p-5 rounded-3xl space-y-4">
            <div className="border-b border-slate-900 pb-3">
              <span className="text-xs font-bold font-mono text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-cyan-400" />
                OPPORTUNITY DETECTOR
              </span>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                Detects gaps in system workloads or user behavior to resolve.
              </p>
            </div>

            <div className="space-y-3">
              {opportunities.map((opp) => (
                <div key={opp.id} className="bg-black/40 border border-slate-950 p-3.5 rounded-xl space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[9px] font-mono font-bold bg-slate-800 text-slate-400 px-1.5 py-0.2 rounded uppercase">
                        {opp.source.replace('_', ' ')}
                      </span>
                      <p className="text-xs text-white leading-relaxed font-mono mt-1">
                        {opp.description}
                      </p>
                    </div>

                    <span className={`text-[8px] font-mono font-bold uppercase px-2 py-0.5 rounded border shrink-0 ${
                      opp.potentialImpact === "high" ? "bg-red-950/20 text-red-400 border-red-500/20 animate-pulse" :
                      opp.potentialImpact === "medium" ? "bg-amber-950/20 text-amber-400 border-amber-500/20" :
                      "bg-slate-900 text-slate-400 border-slate-800"
                    }`}>
                      {opp.potentialImpact} Impact
                    </span>
                  </div>

                  <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-900 text-[11px] font-mono text-slate-400 flex items-center justify-between gap-3">
                    <span>Remedy: <span className="text-cyan-400 font-bold">{opp.remedyAction}</span></span>
                    
                    {opp.status === "detected" ? (
                      <div className="flex gap-1 shrink-0">
                        <button
                          onClick={() => onActUponOpportunity(opp.id)}
                          disabled={heartbeat.killSwitchEngaged}
                          className="text-[9px] bg-cyan-500 text-white font-bold px-2 py-1 rounded hover:bg-cyan-600 transition-all"
                        >
                          ACT
                        </button>
                        <button
                          onClick={() => onDismissOpportunity(opp.id)}
                          className="text-[9px] bg-slate-800 text-slate-400 font-bold px-2 py-1 rounded hover:bg-slate-700 transition-all"
                        >
                          HIDE
                        </button>
                      </div>
                    ) : opp.status === "acted_upon" ? (
                      <span className="text-[9px] text-emerald-400 font-bold uppercase">✓ RESOLVED</span>
                    ) : (
                      <span className="text-[9px] text-slate-500 font-bold uppercase">DISMISSED</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* V7 KEY SYSTEM 5: EVOLVING BELIEF SYSTEM */}
          <div className="bg-slate-900/30 border border-slate-800/80 p-5 rounded-3xl space-y-4">
            <div className="border-b border-slate-900 pb-3">
              <span className="text-xs font-bold font-mono text-slate-300 flex items-center gap-1.5">
                <Database className="w-4 h-4 text-purple-400" />
                EVOLVING BELIEF SYSTEM
              </span>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                Axiomatic assumptions and user models generated to weight actions.
              </p>
            </div>

            {/* Custom belief addition */}
            <form onSubmit={handleBeliefSubmit} className="grid grid-cols-12 gap-1.5">
              <input
                type="text"
                value={beliefInput}
                onChange={(e) => setBeliefInput(e.target.value)}
                placeholder="Teach Bela a new system belief..."
                className="col-span-8 bg-black/60 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                className="col-span-4 bg-purple-500/15 hover:bg-purple-500 hover:text-white border border-purple-500/25 px-2 py-2 rounded-xl text-xs font-mono font-bold text-purple-400 transition-all flex items-center justify-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Teach</span>
              </button>
            </form>

            <div className="space-y-3 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
              {beliefs.map((belief) => (
                <div key={belief.id} className="bg-black/40 border border-slate-950 p-3.5 rounded-xl space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <p className="text-xs text-slate-200 leading-normal font-mono font-bold">
                      "{belief.premise}"
                    </p>
                    <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border shrink-0 ${
                      belief.status === "active" ? "bg-purple-950/20 text-purple-400 border-purple-500/20" :
                      belief.status === "questioned" ? "bg-amber-950/20 text-amber-400 border-amber-500/20" :
                      "bg-red-950/20 text-red-400 border-red-500/20"
                    }`}>
                      {belief.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-900/60">
                    <span>Source: <span className="text-cyan-400 font-bold">{belief.source.replace('_', ' ')}</span></span>
                    <span>Confidence: <span className="text-white font-bold">{belief.confidence}%</span></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
