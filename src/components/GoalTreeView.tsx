import React from "react";
import { GitCommit, GitPullRequest, ArrowDownRight, Award, Circle, ChevronRight, CheckCircle2 } from "lucide-react";
import { GoalNode } from "../types";

interface GoalTreeViewProps {
  goals: GoalNode[];
  onToggleGoalStatus: (id: string) => void;
}

export default function GoalTreeView({ goals, onToggleGoalStatus }: GoalTreeViewProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-400 bg-red-950/25 border-red-500/20";
      case "medium":
        return "text-amber-400 bg-amber-950/25 border-amber-500/20";
      default:
        return "text-cyan-400 bg-cyan-950/25 border-cyan-500/20";
    }
  };

  const longTermGoals = goals.filter((g) => g.type === "long_term");
  const mediumTermGoals = goals.filter((g) => g.type === "medium_term");
  const tasks = goals.filter((g) => g.type === "task");

  return (
    <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
      <div className="border-b border-slate-900 pb-4 mb-6">
        <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
          <GitPullRequest className="w-5 h-5 text-purple-400 animate-pulse" />
          GOAL HIERARCHY SYSTEM (DESTRUCTURING ENGINE)
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Bela decomposes active missions into recursive layers of long-term goals, medium-term triggers, and concrete atomic execution scripts.
        </p>
      </div>

      <div className="space-y-6">
        {/* Cascade Columns */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          {/* Column 1: Long-Term Goals */}
          <div className="bg-slate-900/30 border border-slate-800 p-4 rounded-2xl flex flex-col min-h-[350px]">
            <div className="flex items-center justify-between border-b border-slate-850 pb-2 mb-3">
              <span className="text-xs font-bold font-mono text-slate-300 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-pink-400" />
                LONG TERM GOALS
              </span>
              <span className="text-[10px] bg-pink-500/10 text-pink-400 px-2 py-0.5 rounded font-mono font-bold">
                TIER 1
              </span>
            </div>

            <div className="space-y-2.5 flex-1 overflow-y-auto custom-scrollbar pr-1">
              {longTermGoals.map((goal) => (
                <div
                  key={goal.id}
                  onClick={() => onToggleGoalStatus(goal.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    goal.status === "completed"
                      ? "bg-green-950/10 border-green-500/20 opacity-60"
                      : "bg-slate-950/50 border-slate-800/80 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-white block truncate">{goal.title}</span>
                    <span className={`text-[8px] font-mono border px-1.5 py-0.2 rounded ${getPriorityColor(goal.priority)}`}>
                      {goal.priority.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mt-2 pt-1 border-t border-slate-900">
                    <span>IMP: {goal.importance}/10</span>
                    <span className={goal.status === "completed" ? "text-green-400" : "text-amber-500"}>
                      {goal.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Medium-Term Milestones */}
          <div className="bg-slate-900/30 border border-slate-800 p-4 rounded-2xl flex flex-col min-h-[350px]">
            <div className="flex items-center justify-between border-b border-slate-850 pb-2 mb-3">
              <span className="text-xs font-bold font-mono text-slate-300 flex items-center gap-1.5">
                <GitCommit className="w-4 h-4 text-purple-400" />
                MEDIUM TERM STEPS
              </span>
              <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded font-mono font-bold">
                TIER 2
              </span>
            </div>

            <div className="space-y-2.5 flex-1 overflow-y-auto custom-scrollbar pr-1">
              {mediumTermGoals.map((goal) => (
                <div
                  key={goal.id}
                  onClick={() => onToggleGoalStatus(goal.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    goal.status === "completed"
                      ? "bg-green-950/10 border-green-500/20 opacity-60"
                      : "bg-slate-950/50 border-slate-800/80 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-white block truncate">{goal.title}</span>
                    <span className={`text-[8px] font-mono border px-1.5 py-0.2 rounded ${getPriorityColor(goal.priority)}`}>
                      {goal.priority.toUpperCase()}
                    </span>
                  </div>
                  {goal.dependencies.length > 0 && (
                    <div className="text-[9px] text-slate-500 font-mono mt-1.5 truncate">
                      Depends: {goal.dependencies.join(", ")}
                    </div>
                  )}
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mt-2 pt-1 border-t border-slate-900">
                    <span>IMP: {goal.importance}/10</span>
                    <span className={goal.status === "completed" ? "text-green-400" : "text-purple-400"}>
                      {goal.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Atomic Actions & Tasks */}
          <div className="bg-slate-900/30 border border-slate-800 p-4 rounded-2xl flex flex-col min-h-[350px]">
            <div className="flex items-center justify-between border-b border-slate-850 pb-2 mb-3">
              <span className="text-xs font-bold font-mono text-slate-300 flex items-center gap-1.5">
                <ChevronRight className="w-4 h-4 text-cyan-400" />
                ATOMIC ACTIONS
              </span>
              <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded font-mono font-bold">
                TIER 3
              </span>
            </div>

            <div className="space-y-2.5 flex-1 overflow-y-auto custom-scrollbar pr-1">
              {tasks.map((goal) => (
                <div
                  key={goal.id}
                  onClick={() => onToggleGoalStatus(goal.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    goal.status === "completed"
                      ? "bg-green-950/10 border-green-500/20 opacity-60"
                      : "bg-slate-950/50 border-slate-800/80 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-white block truncate">{goal.title}</span>
                    <span className={`text-[8px] font-mono border px-1.5 py-0.2 rounded ${getPriorityColor(goal.priority)}`}>
                      {goal.priority.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mt-2 pt-1 border-t border-slate-900">
                    <span>IMP: {goal.importance}/10</span>
                    <span className={goal.status === "completed" ? "text-green-400" : "text-cyan-400"}>
                      {goal.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Tree flow visualization block */}
        <div className="bg-slate-950/80 rounded-2xl border border-slate-900 p-4 font-mono text-xs text-slate-400">
          <div className="flex items-center gap-2 mb-2 text-white">
            <ArrowDownRight className="w-4 h-4 text-pink-400" />
            <span>Dependency Flow Analysis</span>
          </div>
          <div className="space-y-1 text-[11px] text-slate-500 pl-4 border-l border-slate-850">
            <p>➔ [M001] Build AI Report System ➔ [G1_LT] Deploy modular OS (Priority: HIGH)</p>
            <p className="pl-4">↳ [G1_MT] Write neural plugin configs (Dependency: G1_LT)</p>
            <p className="pl-8">↳ [G1_TSK] Build localized WhatsApp draft triggers (Dependency: G1_MT)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
