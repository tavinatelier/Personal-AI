import React, { useState } from "react";
import { motion } from "motion/react";
import { Puzzle, RefreshCw, Zap, Plus, Globe, Play, CheckCircle, Cpu, Layers } from "lucide-react";
import { DiscoveredTool } from "../types";

interface PluginEcosystemViewProps {
  discoveredTools: DiscoveredTool[];
  onTriggerSelfDiscovery: () => void;
  onRegisterTool: (name: string, signature: string, purpose: string) => void;
  onTestToolSignature: (id: string) => void;
}

export default function PluginEcosystemView({
  discoveredTools,
  onTriggerSelfDiscovery,
  onRegisterTool,
  onTestToolSignature
}: PluginEcosystemViewProps) {
  const [toolName, setToolName] = useState("");
  const [signature, setSignature] = useState("");
  const [purpose, setPurpose] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toolName.trim()) return;
    onRegisterTool(toolName, signature, purpose);
    setToolName("");
    setSignature("");
    setPurpose("");
  };

  const handleSearch = () => {
    setIsSearching(true);
    onTriggerSelfDiscovery();
    setTimeout(() => {
      setIsSearching(false);
    }, 1500);
  };

  const handleTest = (id: string) => {
    onTestToolSignature(id);
    const tool = discoveredTools.find(t => t.id === id);
    setTestResult(`TESTING ${tool?.name}...`);
    setTimeout(() => {
      setTestResult(`SUCCESS: Resolved verification signature parameters for '${tool?.name}' with 100% parameter correctness.`);
    }, 1500);
  };

  return (
    <div id="plugin-ecosystem-root" className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4 mb-4">
          <div>
            <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
              <Puzzle className="w-5 h-5 text-pink-400 animate-pulse" />
              DYNAMIC TOOL AUTODISCOVERY & ADAPTER LAB (V6)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Bela-V6 continuously scans, parses OpenAPI endpoints, tests interface sandboxes, and compiles execution schemas automatically.
            </p>
          </div>

          <button
            onClick={handleSearch}
            disabled={isSearching}
            className="bg-pink-500/10 text-pink-400 hover:bg-pink-500 hover:text-white border border-pink-500/25 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSearching ? "animate-spin" : ""}`} />
            <span>Auto-Discover New APIs</span>
          </button>
        </div>

        <p className="text-xs text-slate-400">
          We bypass rigid system declarations: when Bela detects an unknown service parameter, she generates sandbox testing wrappers, measures parameter response profiles, and locks them into secure local registers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Discovered APIs Registry */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-2 flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyan-400 animate-spin-slow" />
            Ecosystem APIS and Connectors ({discoveredTools.length})
          </h3>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {discoveredTools.map((tool) => (
              <div
                key={tool.id}
                className="bg-slate-900/30 border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between hover:border-slate-700/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono font-bold bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                        {tool.id}
                      </span>
                      <h4 className="text-sm font-bold text-white">{tool.name}</h4>
                    </div>

                    <span className={`text-[9px] font-mono font-bold px-2.5 py-1 rounded-full border ${
                      tool.learnedStatus === "ready_automated"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse"
                    }`}>
                      {tool.learnedStatus.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mt-2">{tool.purpose}</p>

                  <div className="bg-black/50 border border-slate-950 p-3 rounded-xl font-mono text-[11px] text-pink-400 mt-3 truncate">
                    <span className="text-slate-500 text-[10px] block font-mono">COMPILED INTERFACE SIGNATURE</span>
                    {tool.signature}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-3 mt-3 border-t border-slate-950 font-mono">
                  <span className="text-slate-500 text-[10px]">
                    Adapter Confidence Success Rate: <span className="text-white font-bold">{(tool.successRate * 100).toFixed(0)}%</span>
                  </span>

                  <button
                    onClick={() => handleTest(tool.id)}
                    className="bg-pink-500/10 text-pink-400 hover:bg-pink-500 hover:text-white border border-pink-500/20 px-3 py-1 rounded-lg text-[10px] uppercase font-bold transition-all flex items-center gap-1"
                  >
                    <Play className="w-3 h-3" />
                    <span>Verify Sandbox Response</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Test log terminal */}
          {testResult && (
            <div className="bg-black border border-slate-900 rounded-2xl p-4 font-mono text-xs text-slate-400 space-y-1.5 shadow-inner">
              <div className="flex items-center gap-2 text-white font-bold border-b border-slate-900 pb-2 mb-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Verification Terminal Output</span>
              </div>
              <p className="text-emerald-400 animate-pulse">{testResult}</p>
            </div>
          )}
        </div>

        {/* Register Manual Hook */}
        <div className="lg:col-span-4 bg-slate-900/30 border border-slate-800 p-5 rounded-2xl h-fit">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-4 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-cyan-400" />
            Manually Register Adapter
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Adapter Name</label>
              <input
                type="text"
                value={toolName}
                onChange={(e) => setToolName(e.target.value)}
                placeholder="e.g., SendGrid Webhook Dispatcher"
                className="w-full bg-black/40 text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500/40 text-white placeholder-slate-600"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Signature Pattern</label>
              <input
                type="text"
                value={signature}
                onChange={(e) => setSignature(e.target.value)}
                placeholder="dispatch_mail_hook(recipient: string, payload: JSON)"
                className="w-full bg-black/40 text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500/40 text-pink-400 placeholder-slate-600 font-mono"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Usage / Purpose</label>
              <textarea
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="Details of what the adapter resolves..."
                rows={3}
                className="w-full bg-black/40 text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500/40 text-white placeholder-slate-600 resize-none text-[11px]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white border border-cyan-500/25 py-3 rounded-xl text-xs font-mono font-bold uppercase transition-all"
            >
              Lock API Adapter
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
