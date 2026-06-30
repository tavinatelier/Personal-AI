import React, { useState } from "react";
import { motion } from "motion/react";
import { Target, Play, Pause, Flame, Clock, Plus, Trash2, Shield, Users, Layers, TrendingUp } from "lucide-react";
import { Mission, SwarmAgent } from "../types";

interface MissionControlProps {
  missions: Mission[];
  agents: SwarmAgent[];
  onToggleMissionStatus: (id: string) => void;
  onAddMission: (title: string, description: string, duration: string, assignedAgentId: string) => void;
  onDeleteMission: (id: string) => void;
}

export default function MissionControl({
  missions,
  agents,
  onToggleMissionStatus,
  onAddMission,
  onDeleteMission
}: MissionControlProps) {
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newDuration, setNewDuration] = useState("3 days");
  const [assignedAgentId, setAssignedAgentId] = useState("SA-001");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddMission(newTitle, newDesc, newDuration, assignedAgentId);
    setNewTitle("");
    setNewDesc("");
  };

  return (
    <div id="mission-control-root" className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4 mb-4">
          <div>
            <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
              <Target className="w-5 h-5 text-pink-500 animate-pulse" />
              MISSION CONTROL DESK (V6 CONTINUOUS EXECUTION)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Bela-V6 manages complex long-running operations by assigning distinct sub-agents to swarm over decomposed goals.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-pink-950/20 border border-pink-500/20 px-3.5 py-1.5 rounded-xl text-xs font-mono text-pink-400">
            <Shield className="w-4 h-4" />
            <span>Always-On Swarm Execution Active</span>
          </div>
        </div>

        {/* High-level stats panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Simultaneous Missions</span>
              <span className="text-2xl font-bold font-mono text-white mt-1 block">
                {missions.length} <span className="text-xs text-slate-400">active</span>
              </span>
            </div>
            <Target className="w-8 h-8 text-pink-400/40" />
          </div>

          <div className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Collaborating Agents</span>
              <span className="text-2xl font-bold font-mono text-white mt-1 block">
                {agents.filter(a => a.status !== "offline").length} <span className="text-xs text-slate-400">online</span>
              </span>
            </div>
            <Users className="w-8 h-8 text-cyan-400/40" />
          </div>

          <div className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Global Mission Progress</span>
              <span className="text-2xl font-bold font-mono text-white mt-1 block">
                {(missions.reduce((acc, m) => acc + m.progress, 0) / (missions.length || 1)).toFixed(0)}%
              </span>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-400/40" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Missions Stream */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-2 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500" />
            Active Ecosystem Missions ({missions.length})
          </h3>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {missions.length > 0 ? (
              missions.map((mission) => {
                // Link an agent just for visual presentation
                const randomAgent = agents[Math.floor((mission.title.length + mission.progress) % agents.length)];
                return (
                  <motion.div
                    key={mission.id}
                    layoutId={`mission-${mission.id}`}
                    className="bg-slate-900/30 border border-slate-800/80 p-5 rounded-2xl flex flex-col gap-4 hover:border-slate-700/60 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[9px] font-mono font-bold bg-slate-800 text-slate-400 px-2.5 py-0.5 rounded-full">
                            {mission.id}
                          </span>
                          <h4 className="text-sm font-bold text-white">{mission.title}</h4>
                        </div>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">{mission.description}</p>
                      </div>
                      <span
                        className={`text-[9px] font-mono font-bold px-3 py-1 rounded-full ${
                          mission.status === "active"
                            ? "bg-pink-500/10 text-pink-400 border border-pink-500/20"
                            : mission.status === "completed"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-slate-800 text-slate-500 border border-slate-700"
                        }`}
                      >
                        {mission.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Progress Monitor */}
                    <div>
                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-1.5">
                        <span className="flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-pink-400" />
                          COGNITIVE PROGRESS BLOCK
                        </span>
                        <span>{mission.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                        <div
                          className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 transition-all duration-500"
                          style={{ width: `${mission.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Assigned Swarm Sub-agent */}
                    <div className="bg-black/40 border border-slate-950 p-3 rounded-xl flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-slate-850 flex items-center justify-center text-xs border border-slate-800 font-mono text-cyan-400 font-bold">
                          🤖
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-slate-500 uppercase block">Sub-Agent Swarm Lead</span>
                          <span className="text-xs font-bold text-white font-mono">{randomAgent.name} ({randomAgent.role})</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${
                        randomAgent.status === "thinking" ? "text-purple-400 bg-purple-950/30 animate-pulse" : "text-green-400 bg-green-950/30"
                      }`}>
                        {randomAgent.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Metadata & Directives Controls */}
                    <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-950 font-mono">
                      <div className="flex items-center gap-4 text-slate-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-cyan-400" />
                          Cycle: {mission.duration}
                        </span>
                        <span>
                          Decomposed Goals: {mission.linkedGoals.length || 2} Linked
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onToggleMissionStatus(mission.id)}
                          className={`p-2 rounded-xl border transition-all ${
                            mission.status === "active"
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20"
                              : "bg-pink-500/10 text-pink-400 border-pink-500/20 hover:bg-pink-500/20"
                          }`}
                          title={mission.status === "active" ? "Pause Continuous Cycle" : "Resume Continuous Cycle"}
                        >
                          {mission.status === "active" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => onDeleteMission(mission.id)}
                          className="p-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors"
                          title="Purge Directive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center p-12 border border-dashed border-slate-800 rounded-3xl text-slate-500 font-mono">
                <Target className="w-10 h-10 text-slate-800 mb-2" />
                <span className="text-xs">No active global missions registered.</span>
              </div>
            )}
          </div>
        </div>

        {/* Launch Continuous Mission Panel */}
        <div className="lg:col-span-4 bg-slate-900/30 border border-slate-800/80 p-5 rounded-2xl h-fit">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-4 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-pink-400" />
            Launch Multi-Agent Mission
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Mission Objectives</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Code consensus-based risk gateway"
                className="w-full bg-black/40 text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-pink-500/40 text-white placeholder-slate-600"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Directive Narrative</label>
              <textarea
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Details of the swarm objectives..."
                rows={3}
                className="w-full bg-black/40 text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-pink-500/40 text-white placeholder-slate-600 resize-none text-[11px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Cycle Window</label>
                <select
                  value={newDuration}
                  onChange={(e) => setNewDuration(e.target.value)}
                  className="w-full bg-black/40 text-xs px-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-pink-500/40 text-slate-300"
                >
                  <option value="1 day">1 Day</option>
                  <option value="3 days">3 Days</option>
                  <option value="7 days">7 Days</option>
                  <option value="Always-on">Always-on</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Orchestrate Lead</label>
                <select
                  value={assignedAgentId}
                  onChange={(e) => setAssignedAgentId(e.target.value)}
                  className="w-full bg-black/40 text-xs px-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-pink-500/40 text-slate-300"
                >
                  {agents.map((agent) => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name.split(" ")[0]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-pink-500/10 text-pink-400 hover:bg-pink-500 hover:text-white border border-pink-500/25 py-3 rounded-xl text-xs font-mono font-bold uppercase transition-all shadow-[0_0_15px_rgba(244,63,94,0.1)]"
            >
              DEPLOY COGNITIVE DIRECTIVE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
