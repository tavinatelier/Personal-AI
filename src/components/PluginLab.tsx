import React, { useState } from "react";
import { Puzzle, RefreshCcw, Search, Eye, Sparkles, HelpCircle, Code } from "lucide-react";
import { DiscoveredTool } from "../types";

interface PluginLabProps {
  discoveredTools: DiscoveredTool[];
  onTriggerSelfDiscovery: () => void;
}

export default function PluginLab({ discoveredTools, onTriggerSelfDiscovery }: PluginLabProps) {
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    onTriggerSelfDiscovery();
    setTimeout(() => {
      setIsScanning(false);
    }, 1500);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "ready_automated":
        return "text-green-400 bg-green-950/25 border-green-500/20";
      case "learning":
        return "text-purple-400 bg-purple-950/25 border-purple-500/20 animate-pulse";
      default:
        return "text-amber-400 bg-amber-950/25 border-amber-500/20";
    }
  };

  return (
    <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
            <Puzzle className="w-5 h-5 text-purple-400" />
            TOOL SELF-DISCOVERY & ADAPTER LAB
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            V5 scans system directories and virtual networks to identify third-party modules, parsing signatures autonomously without manual wiring.
          </p>
        </div>
        <button
          onClick={handleScan}
          disabled={isScanning}
          className="bg-purple-500/10 text-purple-400 hover:bg-purple-500 hover:text-white border border-purple-500/25 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 shrink-0 disabled:opacity-50"
        >
          <Search className={`w-3.5 h-3.5 ${isScanning ? "animate-spin" : ""}`} />
          <span>Discover New Endpoint APIs</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Discovered List */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" />
            Learned API Systems ({discoveredTools.length})
          </h3>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
            {discoveredTools.map((tool) => (
              <div
                key={tool.id}
                className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-2xl flex flex-col gap-3 hover:border-slate-700/60 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[9px] font-mono font-bold bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full">
                        {tool.id}
                      </span>
                      <h4 className="text-sm font-bold text-white">{tool.name}</h4>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{tool.purpose}</p>
                  </div>
                  <span className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded-full border ${getStatusStyle(tool.learnedStatus)}`}>
                    {tool.learnedStatus.toUpperCase().replace("_", " ")}
                  </span>
                </div>

                {/* Technical details block */}
                <div className="bg-black/40 p-3 rounded-xl border border-slate-950/80 text-[10px] font-mono space-y-2">
                  <div className="flex justify-between items-center text-slate-500">
                    <span>CALL SIGNATURE</span>
                    <span className="text-slate-300">{tool.signature}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">AUTONOMY CONFIDENCE RATE</span>
                    <span className="text-pink-400 font-bold">{(tool.successRate * 100).toFixed(0)}%</span>
                  </div>
                  {/* Progress bar of learned confidence */}
                  <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: `${tool.successRate * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info panel */}
        <div className="lg:col-span-4 bg-slate-900/30 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between h-[415px]">
          <div>
            <span className="text-xs font-bold font-mono text-slate-300 border-b border-slate-850 pb-2 mb-4 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-purple-400" />
              Adapter Learning Loop
            </span>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block">SIGNATURE DETECTOR</span>
                <span className="text-xs text-slate-300">Autonomously parse OpenAPI schemas, JSON structures, or static declarations.</span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block">AUTO ADAPTER</span>
                <span className="text-xs text-slate-300">Generate local client files and parameter translators on the fly.</span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block">CONFIDENCE THRESHOLD</span>
                <span className="text-xs text-slate-300 font-bold text-white">85% minimum rate required before automatic pipeline trigger.</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-900 text-slate-500 font-mono text-[10px] space-y-2 leading-relaxed">
            <div className="flex items-center gap-1.5 text-white font-bold">
              <Code className="w-3.5 h-3.5 text-cyan-400" />
              <span>Translation Schema</span>
            </div>
            <p>1. Identify binary exports or REST urls.</p>
            <p>2. Compile mock parameters and run test logs.</p>
            <p>3. Generate safe translation adapters.</p>
            <p>4. Promote to verified execution plugin.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
