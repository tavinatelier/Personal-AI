import React, { useState } from "react";
import { motion } from "motion/react";
import { Award, Zap, TrendingUp, Check, Play, RefreshCw, MessageSquare, Star } from "lucide-react";
import { LearningOptimization } from "../types";

interface LearningDashboardProps {
  optimizations: LearningOptimization[];
  onTriggerOptimization: () => void;
  onAddFeedback: (feedbackText: string, rating: number) => void;
}

export default function LearningDashboard({
  optimizations,
  onTriggerOptimization,
  onAddFeedback
}: LearningDashboardProps) {
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(5);
  const [isOptimizing, setIsOptimizing] = useState(false);

  const handleOptimize = () => {
    setIsOptimizing(true);
    onTriggerOptimization();
    setTimeout(() => {
      setIsOptimizing(false);
    }, 1200);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    onAddFeedback(feedback, rating);
    setFeedback("");
    setRating(5);
  };

  return (
    <div id="learning-dashboard-root" className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4 mb-4">
          <div>
            <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400 animate-pulse" />
              SELF-LEARNING & BEHAVIOR OPTIMIZATION SYSTEM (V6)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Bela-V6 learns from previous actions, optimizing tool sequences, pipeline execution, and model prompt weights over time.
            </p>
          </div>

          <button
            onClick={handleOptimize}
            disabled={isOptimizing}
            className="bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white border border-amber-500/25 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isOptimizing ? "animate-spin" : ""}`} />
            <span>Tune Behavior Model</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="bg-slate-900/30 border border-slate-800/60 p-4 rounded-2xl">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">Evolution Score</span>
            <span className="text-2xl font-bold font-mono text-amber-400 mt-1 block">
              96.4 <span className="text-xs text-slate-400">/ 100</span>
            </span>
          </div>

          <div className="bg-slate-900/30 border border-slate-800/60 p-4 rounded-2xl">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">Confidence Delta</span>
            <span className="text-2xl font-bold font-mono text-emerald-400 mt-1 block">
              +14.2% <span className="text-xs text-slate-400">this turn</span>
            </span>
          </div>

          <div className="bg-slate-900/30 border border-slate-800/60 p-4 rounded-2xl">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">Trained Experiences</span>
            <span className="text-2xl font-bold font-mono text-cyan-400 mt-1 block">
              348 <span className="text-xs text-slate-400">episodes</span>
            </span>
          </div>

          <div className="bg-slate-900/30 border border-slate-800/60 p-4 rounded-2xl">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">Optimizations Cached</span>
            <span className="text-2xl font-bold font-mono text-purple-400 mt-1 block">
              {optimizations.length} <span className="text-xs text-slate-400">strategies</span>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Optimizations Registry */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            Behavior Strategy Enhancements ({optimizations.length})
          </h3>

          <div className="space-y-3 max-h-[480px] overflow-y-auto pr-2 custom-scrollbar">
            {optimizations.length > 0 ? (
              optimizations.map((opt) => (
                <div
                  key={opt.id}
                  className="bg-slate-900/30 border border-slate-800/80 p-5 rounded-2xl space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[9px] font-mono font-bold bg-slate-800 text-slate-400 px-2.5 py-0.5 rounded-full uppercase">
                        {opt.metric}
                      </span>
                      <h4 className="text-xs font-bold text-white mt-1.5">{opt.strategyApplied}</h4>
                    </div>
                    <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-950/20 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
                      <Zap className="w-3 h-3 text-emerald-400" />
                      +{opt.confidenceBoost}% Confidence
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 bg-black/40 border border-slate-950 p-3 rounded-xl text-xs font-mono">
                    <div>
                      <span className="text-[9px] text-slate-500 block">Baseline Parameter</span>
                      <span className="text-slate-300 block mt-0.5 truncate">{opt.beforeValue}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-cyan-400 block">Optimized Parameter</span>
                      <span className="text-cyan-400 block mt-0.5 font-bold truncate">{opt.afterValue}</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-500 font-mono text-right">
                    Optimization Timestamp: {opt.timestamp}
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center p-12 border border-dashed border-slate-800 rounded-3xl text-slate-500 font-mono">
                <Award className="w-10 h-10 text-slate-800 mb-2" />
                <span className="text-xs">No active strategy optimizations recorded.</span>
              </div>
            )}
          </div>
        </div>

        {/* User feedback training loop */}
        <div className="lg:col-span-4 bg-slate-900/30 border border-slate-800 p-5 rounded-2xl h-fit">
          <h3 className="text-xs font-bold font-mono uppercase text-slate-300 tracking-wider mb-4 flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            Inject Human Feedback Loop
          </h3>

          <p className="text-[11px] text-slate-400 mb-4 leading-relaxed font-mono">
            Directly guide Bela's behavioral training weights. Submitting rating-guided evaluations updates her semantic neural filters.
          </p>

          <form onSubmit={handleSubmitFeedback} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Experience Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    <Star className={`w-5 h-5 ${star <= rating ? "fill-amber-400 text-amber-400" : "text-slate-600"}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5">Behavioral Correction Notes</label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="e.g., Prioritize Webhook checks during critical API network timeouts..."
                rows={4}
                className="w-full bg-black/40 text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-pink-500/40 text-white placeholder-slate-600 resize-none text-[11px]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white border border-amber-500/25 py-3 rounded-xl text-xs font-mono font-bold uppercase transition-all"
            >
              Train Neural Weights
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
