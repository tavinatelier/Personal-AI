import React, { useState } from "react";
import { Target, Play, Pause, CheckCircle, Flame, Clock, Plus, Trash2, Shield } from "lucide-react";
import { Mission } from "../types";

interface MissionPanelProps {
  missions: Mission[];
  onToggleMissionStatus: (id: string) => void;
  onAddMission: (title: string, description: string, duration: string) => void;
  onDeleteMission: (id: string) => void;
}

export default function MissionPanel({
  missions,
  onToggleMissionStatus,
  onAddMission,
  onDeleteMission
}: MissionPanelProps) {
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newDuration, setNewDuration] = useState("3 days");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddMission(newTitle, newDesc, newDuration);
    setNewTitle("");
    setNewDesc("");
  };

  return (
    <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-900 pb-4">
        <div>
          <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
            <Target className="w-5 h-5 text-pink-400" />
            MISSION MANAGER CORE (V5 LONG-TERM MEMORY)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Missions represent durable global directives that survive operating system restarts, directing long-term planning.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-mono">
          <Shield className="w-3.5 h-3.5 text-cyan-400" />
          <span>Persistence Engine: Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Missions */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-2 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500" />
            Active OS Missions ({missions.length})
          </h3>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
            {missions.length > 0 ? (
              missions.map((mission) => (
                <div
                  key={mission.id}
                  className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-2xl flex flex-col gap-3 hover:border-slate-700/60 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono font-bold bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full">
                          {mission.id}
                        </span>
                        <h4 className="text-sm font-bold text-white">{mission.title}</h4>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{mission.description}</p>
                    </div>
                    <span
                      className={`text-[9px] font-mono font-bold px-2.5 py-1 rounded-full ${
                        mission.status === "active"
                          ? "bg-pink-500/10 text-pink-400 border border-pink-500/20"
                          : mission.status === "completed"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : "bg-slate-800 text-slate-500"
                      }`}
                    >
                      {mission.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-1">
                      <span>PROGRESS BLOCK</span>
                      <span>{mission.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-gradient-to-r from-pink-500 to-cyan-400 transition-all duration-500"
                        style={{ width: `${mission.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Actions & Meta */}
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-950/80 font-mono">
                    <div className="flex items-center gap-3 text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        Duration: {mission.duration}
                      </span>
                      <span className="text-[10px]">
                        Goals Linked: {mission.linkedGoals.length}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onToggleMissionStatus(mission.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          mission.status === "active"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/25 hover:bg-amber-500/20"
                            : "bg-pink-500/10 text-pink-400 border-pink-500/25 hover:bg-pink-500/20"
                        }`}
                        title={mission.status === "active" ? "Pause Mission" : "Resume Mission"}
                      >
                        {mission.status === "active" ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => onDeleteMission(mission.id)}
                        className="p-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors"
                        title="Delete Mission"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center p-8 border border-dashed border-slate-800 rounded-3xl text-slate-500 font-mono">
                <CheckCircle className="w-8 h-8 text-slate-800 mb-1" />
                <span className="text-xs">No active global missions.</span>
              </div>
            )}
          </div>
        </div>

        {/* Create Mission Form */}
        <div className="lg:col-span-5 bg-slate-900/30 border border-slate-800 p-5 rounded-2xl">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-4 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-pink-400" />
            Launch Autonomous Mission
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Mission Title</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Build autonomous reporting hub"
                className="w-full bg-black/40 text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-pink-500/40 text-white placeholder-slate-600"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Core Directives / Description</label>
              <textarea
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Describe the overall autonomous target..."
                rows={3}
                className="w-full bg-black/40 text-xs px-3.5 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-pink-500/40 text-white placeholder-slate-600 resize-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Expected Duration</label>
              <select
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="w-full bg-black/40 text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-pink-500/40 text-slate-300"
              >
                <option value="1 day">1 Day Cycle</option>
                <option value="3 days">3 Days Extended</option>
                <option value="7 days">7 Days Long-Term</option>
                <option value="Indefinite">Indefinite Daemon</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-pink-500/10 text-pink-400 hover:bg-pink-500 hover:text-white border border-pink-500/25 py-2.5 rounded-xl text-xs font-mono font-bold uppercase transition-all"
            >
              Initialize Autonomous Routine
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
