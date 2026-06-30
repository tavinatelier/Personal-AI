import React from "react";
import { Brain, User, Target, Layers, Radio, Shield, HelpCircle } from "lucide-react";
import { GlobalContextReality } from "../types";

interface ContextBrainProps {
  reality: GlobalContextReality;
  activeMissionTitle: string;
  activeGoalCount: number;
}

export default function ContextBrain({ reality, activeMissionTitle, activeGoalCount }: ContextBrainProps) {
  return (
    <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
      <div className="border-b border-slate-900 pb-4 mb-6">
        <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
          <Brain className="w-5 h-5 text-pink-400 animate-pulse" />
          GLOBAL COGNITIVE BRAIN (REALITY CONTEXT)
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Bela synthesizes environmental parameters, user identifiers, and scheduled targets into a single cohesive reality frame.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Who User Is */}
        <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between h-[200px] relative overflow-hidden">
          <div className="absolute right-2 top-2 opacity-5">
            <User className="w-24 h-24 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-pink-400 font-mono text-xs font-bold uppercase mb-3">
              <User className="w-4 h-4" />
              <span>User Profile</span>
            </div>
            <h3 className="text-base font-bold text-white mb-1">{reality.userProfile.name}</h3>
            <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono font-bold uppercase">
              {reality.userProfile.role}
            </span>
          </div>
          <div className="text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-950/40">
            Style: {reality.userProfile.moodPreference}
          </div>
        </div>

        {/* Card 2: Current Mission */}
        <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between h-[200px] relative overflow-hidden">
          <div className="absolute right-2 top-2 opacity-5">
            <Target className="w-24 h-24 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase mb-3">
              <Target className="w-4 h-4" />
              <span>Active Directive</span>
            </div>
            <h3 className="text-sm font-bold text-white leading-snug line-clamp-2">{activeMissionTitle || "No active mission directive."}</h3>
          </div>
          <div className="text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-950/40">
            ID: {reality.activeMissionId || "N/A"}
          </div>
        </div>

        {/* Card 3: Active Goals Count */}
        <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between h-[200px] relative overflow-hidden">
          <div className="absolute right-2 top-2 opacity-5">
            <Layers className="w-24 h-24 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-bold uppercase mb-3">
              <Layers className="w-4 h-4" />
              <span>Goal Tree Volume</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-mono font-bold text-white">{activeGoalCount}</span>
              <span className="text-[11px] text-slate-400 font-mono">NODES</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Hierarchically integrated</p>
          </div>
          <div className="text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-950/40">
            Cognitive Depth: Tier 3
          </div>
        </div>

        {/* Card 4: Operating System telemetry */}
        <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between h-[200px] relative overflow-hidden">
          <div className="absolute right-2 top-2 opacity-5">
            <Radio className="w-24 h-24 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-green-400 font-mono text-xs font-bold uppercase mb-3">
              <Radio className="w-4 h-4 animate-pulse" />
              <span>OS State Frame</span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-300 font-mono">
              <div className="flex justify-between">
                <span>CPU:</span>
                <span className="text-white font-bold">{reality.systemState.cpuLoad}%</span>
              </div>
              <div className="flex justify-between">
                <span>MEMORY:</span>
                <span className="text-white font-bold">{reality.systemState.memoryLoad}%</span>
              </div>
              <div className="flex justify-between">
                <span>STATUS:</span>
                <span className="text-green-400 font-bold">{reality.systemState.onlineStatus}</span>
              </div>
            </div>
          </div>
          <div className="text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-950/40">
            Safety Guard: {reality.systemState.safetyLevel}
          </div>
        </div>
      </div>

      {/* Visual mind mapping info */}
      <div className="mt-6 bg-slate-950/80 rounded-2xl border border-slate-900 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span>Reality State Frame: COMMITTED (Hash: 0x82b5fa)</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-500">
          <HelpCircle className="w-4 h-4" />
          <span>Updates autonomously on every chat observe step</span>
        </div>
      </div>
    </div>
  );
}
