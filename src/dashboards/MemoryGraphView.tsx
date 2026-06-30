import React, { useState } from "react";
import { motion } from "motion/react";
import { Share2, Plus, Zap, Heart, CheckCircle, Database, HelpCircle, RefreshCw, Trash2 } from "lucide-react";
import { MemoryGraphNode, MemoryGraphEdge } from "../types";

interface MemoryGraphViewProps {
  nodes: MemoryGraphNode[];
  edges: MemoryGraphEdge[];
  onAddNode: (label: string, type: 'person' | 'goal' | 'task' | 'decision' | 'outcome', importance: number) => void;
  onAddEdge: (source: string, target: string, relationship: 'depends_on' | 'caused_by' | 'improves' | 'failed_by') => void;
  onCompressMemory: () => void;
}

export default function MemoryGraphView({
  nodes,
  edges,
  onAddNode,
  onAddEdge,
  onCompressMemory
}: MemoryGraphViewProps) {
  const [newLabel, setNewLabel] = useState("");
  const [newType, setNewType] = useState<'person' | 'goal' | 'task' | 'decision' | 'outcome'>("goal");
  const [importance, setImportance] = useState(5);
  
  const [sourceNode, setSourceNode] = useState("");
  const [targetNode, setTargetNode] = useState("");
  const [relationship, setRelationship] = useState<'depends_on' | 'caused_by' | 'improves' | 'failed_by'>("depends_on");

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);

  const handleSubmitNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    onAddNode(newLabel, newType, importance);
    setNewLabel("");
  };

  const handleSubmitEdge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceNode || !targetNode) return;
    onAddEdge(sourceNode, targetNode, relationship);
  };

  const handleCompress = () => {
    setIsCompressing(true);
    onCompressMemory();
    setTimeout(() => {
      setIsCompressing(false);
    }, 1500);
  };

  const getNodeColor = (type: string) => {
    switch (type) {
      case "person": return "fill-pink-500 text-pink-400 border-pink-500/25";
      case "goal": return "fill-cyan-400 text-cyan-400 border-cyan-500/25";
      case "task": return "fill-purple-500 text-purple-400 border-purple-500/25";
      case "decision": return "fill-amber-400 text-amber-400 border-amber-500/25";
      default: return "fill-green-400 text-green-400 border-green-500/25";
    }
  };

  const selectedNodeObj = nodes.find(n => n.id === selectedNodeId);

  return (
    <div id="memory-graph-root" className="space-y-6">
      {/* Description header */}
      <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4 mb-4">
          <div>
            <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
              <Share2 className="w-5 h-5 text-purple-400 animate-pulse" />
              LIVING KNOWLEDGE MEMORY GRAPH (V7 EVOLVING COGNITION)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Bela-V7 links events, outcomes, human profiles, beliefs, and atomic goals into a persistent, self-rewriting spatial semantic graph with active node strength decay.
            </p>
          </div>

          <button
            onClick={handleCompress}
            disabled={isCompressing}
            className="bg-purple-500/10 text-purple-400 hover:bg-purple-500 hover:text-white border border-purple-500/25 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isCompressing ? "animate-spin" : ""}`} />
            <span>Compress & Evolve Memory Graph</span>
          </button>
        </div>

        {/* Informational block */}
        <p className="text-xs text-slate-400">
          The memory system runs an automatic semantic thread that identifies duplicate memory nodes, discards noise via a **Memory Compressor**, and strengthens useful edges.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Graph Canvas */}
        <div className="lg:col-span-8 bg-slate-900/20 border border-slate-800 p-5 rounded-3xl relative min-h-[400px] flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
            <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-pink-400" />
              SEMANTIC MAP VISUALIZER
            </span>
            <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded font-mono font-bold">
              {nodes.length} Connected Nodes
            </span>
          </div>

          {/* Canvas simulation */}
          <div className="relative w-full h-[320px] bg-black/60 border border-slate-950 rounded-2xl overflow-hidden flex items-center justify-center">
            {/* Grid SVG Backdrop */}
            <svg className="absolute inset-0 w-full h-full text-slate-900/40 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Simulated Edge Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {edges.map((edge) => {
                const srcIdx = nodes.findIndex(n => n.id === edge.source);
                const tgtIdx = nodes.findIndex(n => n.id === edge.target);
                if (srcIdx === -1 || tgtIdx === -1) return null;
                // Generate a pseudo position based on node index for static visualization
                const total = nodes.length || 1;
                const x1 = 120 + (srcIdx % 3) * 160 + (srcIdx * 15) % 80;
                const y1 = 60 + Math.floor(srcIdx / 3) * 100 + (srcIdx * 10) % 50;
                const x2 = 120 + (tgtIdx % 3) * 160 + (tgtIdx * 15) % 80;
                const y2 = 60 + Math.floor(tgtIdx / 3) * 100 + (tgtIdx * 10) % 50;
                return (
                  <g key={edge.id}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={edge.relationship === "failed_by" ? "#ef4444" : "#ec4899"}
                      strokeWidth="1.5"
                      strokeDasharray="4,4"
                      className="opacity-40"
                    />
                    <text
                      x={(x1 + x2) / 2}
                      y={(y1 + y2) / 2 - 4}
                      fill="#94a3b8"
                      fontSize="8"
                      textAnchor="middle"
                      fontFamily="monospace"
                      className="opacity-70"
                    >
                      {edge.relationship.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Interactive Nodes */}
            <div className="absolute inset-0 p-4 flex flex-wrap gap-4 items-center justify-center pointer-events-auto">
              {nodes.map((node, idx) => {
                const isSelected = selectedNodeId === node.id;
                const nodeStrength = node.strength !== undefined ? node.strength : 100;
                return (
                  <motion.button
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-3 py-2 rounded-xl border font-mono text-xs font-bold transition-all ${
                      isSelected
                        ? "bg-pink-500/20 border-pink-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.3)]"
                        : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${getNodeColor(node.type).split(" ")[0]} inline-block`} />
                      <span>{node.label}</span>
                      <span className="text-[9px] text-pink-500 opacity-80">({nodeStrength}%)</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Node details */}
          <div className="bg-black/40 border border-slate-950 p-3 rounded-xl min-h-[60px] text-xs font-mono flex flex-col justify-center mt-3">
            {selectedNodeObj ? (
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="text-slate-500 uppercase text-[9px] block">Selected Memory Node</span>
                  <span className="text-white font-bold">{selectedNodeObj.label}</span>
                  <span className="text-[10px] text-pink-400 ml-2">({selectedNodeObj.type.toUpperCase()})</span>
                </div>
                <div className="text-slate-500 text-right text-[10px] space-y-0.5">
                  <div>Importance score: {selectedNodeObj.importance}/10</div>
                  <div>Memory Weight: <span className="text-pink-400 font-bold">{selectedNodeObj.strength !== undefined ? selectedNodeObj.strength : 100}% strength</span></div>
                  <div className="block text-[9px] text-slate-600 font-bold">Logged: {selectedNodeObj.timestamp}</div>
                </div>
              </div>
            ) : (
              <p className="text-slate-500 text-center text-[11px]">Click any map node above to inspect its semantic values.</p>
            )}
          </div>
        </div>

        {/* Edit and link nodes panels */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Add Node panel */}
          <div className="bg-slate-900/30 border border-slate-800 p-5 rounded-2xl">
            <span className="text-xs font-bold font-mono text-slate-300 border-b border-slate-850 pb-2 mb-4 flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-pink-400" />
              Ingest Memory Node
            </span>

            <form onSubmit={handleSubmitNode} className="space-y-3">
              <div>
                <label className="block text-[9px] font-mono text-slate-500 uppercase mb-1">Node Concept</label>
                <input
                  type="text"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="e.g., Senpai loves anime"
                  className="w-full bg-black/40 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-pink-500/40 text-white placeholder-slate-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-mono text-slate-500 uppercase mb-1">Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full bg-black/40 text-xs px-2 py-1.5 rounded-lg border border-slate-800 focus:outline-none text-slate-300"
                  >
                    <option value="person">Person</option>
                    <option value="goal">Goal</option>
                    <option value="task">Task</option>
                    <option value="decision">Decision</option>
                    <option value="outcome">Outcome</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-mono text-slate-500 uppercase mb-1">Severity</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={importance}
                    onChange={(e) => setImportance(Number(e.target.value))}
                    className="w-full bg-black/40 text-xs px-2 py-1.5 rounded-lg border border-slate-800 focus:outline-none text-white font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-pink-500/10 text-pink-400 hover:bg-pink-500 hover:text-white border border-pink-500/25 py-2 rounded-lg text-[11px] font-mono font-bold uppercase transition-all"
              >
                Insert Node Block
              </button>
            </form>
          </div>

          {/* Add Link panel */}
          <div className="bg-slate-900/30 border border-slate-800 p-5 rounded-2xl">
            <span className="text-xs font-bold font-mono text-slate-300 border-b border-slate-850 pb-2 mb-4 flex items-center gap-1.5">
              <Share2 className="w-4 h-4 text-cyan-400" />
              Establish Semantic Link
            </span>

            <form onSubmit={handleSubmitEdge} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-mono text-slate-500 uppercase mb-1">Source</label>
                  <select
                    value={sourceNode}
                    onChange={(e) => setSourceNode(e.target.value)}
                    className="w-full bg-black/40 text-xs px-2 py-1.5 rounded-lg border border-slate-800 focus:outline-none text-slate-300"
                  >
                    <option value="">Select</option>
                    {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-mono text-slate-500 uppercase mb-1">Target</label>
                  <select
                    value={targetNode}
                    onChange={(e) => setTargetNode(e.target.value)}
                    className="w-full bg-black/40 text-xs px-2 py-1.5 rounded-lg border border-slate-800 focus:outline-none text-slate-300"
                  >
                    <option value="">Select</option>
                    {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono text-slate-500 uppercase mb-1">Relationship</label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value as any)}
                  className="w-full bg-black/40 text-xs px-2 py-1.5 rounded-lg border border-slate-800 focus:outline-none text-slate-300"
                >
                  <option value="depends_on">DEPENDS_ON</option>
                  <option value="caused_by">CAUSED_BY</option>
                  <option value="improves">IMPROVES</option>
                  <option value="failed_by">FAILED_BY</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white border border-cyan-500/25 py-2 rounded-lg text-[11px] font-mono font-bold uppercase transition-all"
              >
                Synthesize Edge Link
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
