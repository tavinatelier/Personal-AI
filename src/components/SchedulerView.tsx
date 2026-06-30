import React, { useState } from "react";
import { Cpu, Layers, Play, Zap, RefreshCw, BarChart2, Shield } from "lucide-react";
import { SchedulerTask } from "../types";

interface SchedulerViewProps {
  tasks: SchedulerTask[];
  onTriggerSimulation: () => void;
}

export default function SchedulerView({ tasks, onTriggerSimulation }: SchedulerViewProps) {
  const [isSimulating, setIsSimulating] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-red-400 bg-red-950/25 border-red-500/20";
      case "medium": return "text-amber-400 bg-amber-950/25 border-amber-500/20";
      default: return "text-green-400 bg-green-950/25 border-green-500/20";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "running":
        return "bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 animate-pulse";
      case "queued":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/25";
      case "background":
        return "bg-purple-500/10 text-purple-400 border border-purple-500/25";
      default:
        return "bg-green-500/10 text-green-400 border border-green-500/25";
    }
  };

  const handleSimulate = () => {
    setIsSimulating(true);
    onTriggerSimulation();
    setTimeout(() => {
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            CONCURRENCY DAEMON & PRIORITIZED SCHEDULER
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            V5 allocates virtual processor threads and scopes memory buffers depending on task severity and user priority metrics.
          </p>
        </div>
        <button
          onClick={handleSimulate}
          disabled={isSimulating}
          className="bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white border border-cyan-500/25 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 shrink-0 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? "animate-spin" : ""}`} />
          <span>Dispatch Thread Cycles</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Thread Queues */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-2 flex items-center gap-2">
            <Layers className="w-4 h-4 text-pink-400" />
            Allocated Scheduler Tasks ({tasks.length})
          </h3>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-2xl flex flex-col gap-3 hover:border-slate-700/60 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[8px] font-mono border px-1.5 py-0.2 rounded ${getPriorityColor(task.priority)}`}>
                        {task.priority.toUpperCase()}
                      </span>
                      <h4 className="text-sm font-bold text-white">{task.title}</h4>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono mt-1 block">
                      THREAD GRUP: {task.concurrencyGroup.toUpperCase()} • ID: {task.id}
                    </span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${getStatusBadge(task.status)}`}>
                    {task.status.toUpperCase()}
                  </span>
                </div>

                {/* Resource Allocations */}
                <div className="grid grid-cols-2 gap-4 bg-black/40 p-3 rounded-xl border border-slate-950/80">
                  <div>
                    <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-1">
                      <span>V-CPU ASSIGNED</span>
                      <span>{task.resourceAllocation.cpu}%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-pink-500" style={{ width: `${task.resourceAllocation.cpu}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-1">
                      <span>HEAP BUFFER SIZE</span>
                      <span>{task.resourceAllocation.memory}MB</span>
                    </div>
                    <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400" style={{ width: `${(task.resourceAllocation.memory / 128) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resources Metrics Panel */}
        <div className="lg:col-span-4 bg-slate-900/30 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between h-[435px]">
          <div>
            <span className="text-xs font-bold font-mono text-slate-300 border-b border-slate-850 pb-2 mb-4 flex items-center gap-1.5">
              <BarChart2 className="w-4 h-4 text-cyan-400" />
              Processor Stats
            </span>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>CPU ALLOCATION RATE</span>
                  <span className="font-bold text-white">42.8%</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-cyan-500" style={{ width: "42.8%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>MEMORY LOAD (PERSISTENT)</span>
                  <span className="font-bold text-white">512MB / 1024MB</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: "50%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>ACTIVE CORES (THREADS)</span>
                  <span className="font-bold text-white">4 / 4 CORES</span>
                </div>
                <div className="grid grid-cols-4 gap-1 mt-1.5">
                  {[true, true, true, false].map((active, i) => (
                    <div
                      key={i}
                      className={`h-5 rounded border font-mono text-[10px] flex items-center justify-center font-bold ${
                        active
                          ? "bg-cyan-500/10 border-cyan-500/25 text-cyan-400 animate-pulse"
                          : "bg-slate-950 border-slate-850 text-slate-600"
                      }`}
                    >
                      C{i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-900 text-slate-500 font-mono text-[10px] space-y-2 leading-relaxed">
            <div className="flex items-center gap-1.5 text-white font-bold">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Prioritizer Matrix</span>
            </div>
            <p>• High Priority: Assigned immediately to core threads (C1/C2).</p>
            <p>• Medium Priority: Placed in thread queues awaiting allocation.</p>
            <p>• Low Priority: Assigned to background idle state cycles.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
