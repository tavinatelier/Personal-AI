import React, { useState } from "react";
import { Terminal, ShieldCheck, ShieldAlert, RefreshCw, AlertTriangle, Check, Code, Play } from "lucide-react";
import { RecoveryIncident } from "../types";

interface RecoveryConsoleProps {
  incidents: RecoveryIncident[];
  onTriggerRecoverySimulation: () => void;
}

export default function RecoveryConsole({ incidents, onTriggerRecoverySimulation }: RecoveryConsoleProps) {
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulate = () => {
    setIsSimulating(true);
    onTriggerRecoverySimulation();
    setTimeout(() => {
      setIsSimulating(false);
    }, 1500);
  };

  const getStrategyBadge = (strat: string) => {
    switch (strat) {
      case "retry": return "bg-blue-500/10 text-blue-400 border border-blue-500/25";
      case "switch_tool": return "bg-purple-500/10 text-purple-400 border border-purple-500/25";
      case "debug": return "bg-amber-500/10 text-amber-400 border border-amber-500/25 animate-pulse";
      default: return "bg-red-500/10 text-red-400 border border-red-500/25";
    }
  };

  return (
    <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
            <Terminal className="w-5 h-5 text-amber-400" />
            SELF-HEALING FAILURE RECOVERY ENGINE
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            When actions hit network limits or missing bindings, Bela invokes retry structures and debug loops to circumvent block states.
          </p>
        </div>
        <button
          onClick={handleSimulate}
          disabled={isSimulating}
          className="bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white border border-amber-500/25 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 shrink-0 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? "animate-spin" : ""}`} />
          <span>Simulate Operational Fault</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Terminals Console Log */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-2 flex items-center gap-2">
            <Code className="w-4 h-4 text-pink-400" />
            Active Incident Watchdog Log
          </h3>

          <div className="bg-black/80 rounded-2xl border border-slate-850 p-5 font-mono text-xs space-y-4 max-h-[350px] overflow-y-auto custom-scrollbar">
            {incidents.length > 0 ? (
              incidents.map((inc) => (
                <div key={inc.id} className="border-b border-slate-900/60 pb-3 last:border-b-0 last:pb-0 space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="text-red-400 font-bold flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        [FAULT_DETECTED]
                      </span>
                      <span className="text-white font-bold">{inc.failedTask}</span>
                    </div>
                    <span className="text-slate-500">{inc.timestamp}</span>
                  </div>

                  <p className="text-slate-400 text-[11px] leading-relaxed bg-red-950/15 border border-red-900/10 p-2 rounded">
                    Error trace: {inc.errorLog}
                  </p>

                  <div className="flex items-center justify-between text-[11px] gap-2 pt-1 flex-wrap">
                    <div className="flex items-center gap-2 text-slate-500">
                      <span>ATTEMPTS: {inc.attemptCount} / {inc.maxRetries}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        Strategy:
                        <span className={`px-1.5 py-0.2 rounded font-bold uppercase text-[9px] ${getStrategyBadge(inc.currentStrategy)}`}>
                          {inc.currentStrategy}
                        </span>
                      </span>
                    </div>

                    <span className={`font-bold uppercase text-[10px] ${
                      inc.status === "recovered" ? "text-green-400" : "text-amber-400"
                    }`}>
                      {inc.status === "recovered" ? "✓ RECOVERED_OK" : "⌛ REPAIRING..."}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center p-12 text-slate-600 gap-2">
                <ShieldCheck className="w-12 h-12 text-slate-800" />
                <span className="text-xs">No active pipeline faults detected. OS running perfectly.</span>
              </div>
            )}
          </div>
        </div>

        {/* Diagnostics Card */}
        <div className="lg:col-span-4 bg-slate-900/30 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between h-[415px]">
          <div>
            <span className="text-xs font-bold font-mono text-slate-300 border-b border-slate-850 pb-2 mb-4 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-green-400" />
              Recovery Policies
            </span>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block">MAX RETRY COUNTER</span>
                <span className="text-sm font-mono font-bold text-white">3 Cycles before Escalation</span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block">DANGER ESCALATION PROTOCOL</span>
                <span className="text-sm font-mono font-bold text-pink-400">Request UI Approved override</span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block">SELF-DEBUG COMPILER</span>
                <span className="text-sm font-mono font-bold text-green-400">Gemini-3.5-flash debug parser</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-900 text-slate-500 font-mono text-[10px] space-y-2 leading-relaxed">
            <div className="flex items-center gap-1.5 text-white font-bold">
              <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
              <span>Diagnostic Engine</span>
            </div>
            <p>1. Detect fault via stdout/stderr watchers.</p>
            <p>2. Try simple backoff retries (3 iterations).</p>
            <p>3. If failure persists, swap endpoint tool bindings.</p>
            <p>4. Trigger model-assisted autonomous bug correction.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
