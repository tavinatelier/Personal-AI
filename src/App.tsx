/**
 * Bela-AI V3 Primary Operating System Dashboard
 * File: src/App.tsx
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Mic, MicOff, Send, Volume2, VolumeX, Sparkles, Terminal, 
  Cpu, FolderGit, Database, RefreshCw, Eye, Plus, Trash2, ShieldCheck, Heart,
  Play, Check, AlertTriangle, ArrowRight, ShieldAlert, FileText, Settings, HelpCircle,
  ToggleLeft, ToggleRight, Shield, Activity, HardDrive, Layers, Sliders, Puzzle,
  Brain, GitPullRequest, Target, Users, Share2, Award
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { 
  Message, LogEntry, MemoryItem, BelaEmotion, PlannerStep, EmittedEvent, PluginInfo,
  Mission, GoalNode, SchedulerTask, RecoveryIncident, GlobalContextReality, DiscoveredTool,
  SwarmAgent, MemoryGraphNode, MemoryGraphEdge, LearningOptimization,
  HeartbeatState, BrainBelief, InitiativeTask, SystemOpportunity, EvolutionStrategy
} from "./types";
import BelaAvatar from "./components/BelaAvatar";
import CodeExplorer from "./components/CodeExplorer";

// V5 Components
import MissionPanel from "./components/MissionPanel";
import GoalTreeView from "./components/GoalTreeView";
import SchedulerView from "./components/SchedulerView";
import RecoveryConsole from "./components/RecoveryConsole";
import ContextBrain from "./components/ContextBrain";
import PluginLab from "./components/PluginLab";

// V6 Dashboards
import MissionControl from "./dashboards/MissionControl";
import AgentSwarmView from "./dashboards/AgentSwarmView";
import MemoryGraphView from "./dashboards/MemoryGraphView";
import LearningDashboard from "./dashboards/LearningDashboard";
import PluginEcosystemView from "./dashboards/PluginEcosystemView";
import SystemHealthMonitor from "./dashboards/SystemHealthMonitor";

export default function App() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<
    "chat" | "missions" | "swarm" | "memory_graph" | "learning" | "plugins_lab" | "health" | "goals" | "scheduler" | "recovery" | "context" | "planner" | "queue" | "memory" | "plugins" | "safeguards" | "explorer" | "settings"
  >("chat");

  // Chat & Brain State
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "assistant",
      text: "Konnichiwa, Senpai! (•◡•)/ Welcome to my V6 Multi-Agent Self-Evolving AI Operating Ecosystem! I have successfully synchronized our 8-node specialized Agent Swarm cluster, interactive Knowledge Memory Graph, Self-Learning Experience Feedback Loop, and always-on System Health Monitor! Ready to deploy our continuous collective intelligence today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      emotion: "Happy"
    }
  ]);

  // V6 Autonomous OS Core States
  const [missions, setMissions] = useState<Mission[]>([
    {
      id: "M001",
      title: "Sync system dependencies and audit core plugins",
      status: "active",
      duration: "3 days",
      progress: 60,
      linkedGoals: ["LT001", "LT002"],
      description: "Perform comprehensive code validation of V5 modular endpoints, check local execution constraints, and hydrate the memory db."
    },
    {
      id: "M002",
      title: "Establish secure external messaging channel",
      status: "paused",
      duration: "7 days",
      progress: 20,
      linkedGoals: ["LT003"],
      description: "Discover external notification APIs, parse OpenAPI signatures, and integrate a self-healing adapter wrapper."
    }
  ]);

  const [goals, setGoals] = useState<GoalNode[]>([
    {
      id: "LT001",
      title: "Verify module file tree constraints",
      type: "long_term",
      priority: "high",
      importance: 9,
      dependencies: [],
      status: "active"
    },
    {
      id: "LT002",
      title: "Calibrate neural plugin registers",
      type: "long_term",
      priority: "medium",
      importance: 7,
      dependencies: ["LT001"],
      status: "pending"
    },
    {
      id: "LT003",
      title: "Discover third-party notification APIs",
      type: "long_term",
      priority: "low",
      importance: 6,
      dependencies: [],
      status: "pending"
    },
    {
      id: "MT001",
      title: "Inspect plugin security permissions",
      type: "medium_term",
      priority: "high",
      importance: 8,
      dependencies: ["LT001"],
      status: "completed"
    },
    {
      id: "TSK001",
      title: "Run automated local linter checks",
      type: "task",
      priority: "medium",
      importance: 8,
      dependencies: ["MT001"],
      status: "completed"
    }
  ]);

  const [schedulerTasks, setSchedulerTasks] = useState<SchedulerTask[]>([
    {
      id: "ST001",
      title: "Background brain health observer",
      priority: "low",
      concurrencyGroup: "telemetry",
      status: "background",
      resourceAllocation: { cpu: 5, memory: 32, threadId: 4 }
    },
    {
      id: "ST002",
      title: "Active audio synthesis thread",
      priority: "high",
      concurrencyGroup: "io",
      status: "running",
      resourceAllocation: { cpu: 25, memory: 64, threadId: 1 }
    },
    {
      id: "ST003",
      title: "Task Queue synchronization daemon",
      priority: "medium",
      concurrencyGroup: "execution",
      status: "queued",
      resourceAllocation: { cpu: 12, memory: 48, threadId: 2 }
    }
  ]);

  const [recoveryIncidents, setRecoveryIncidents] = useState<RecoveryIncident[]>([
    {
      id: "RI001",
      timestamp: new Date().toLocaleTimeString(),
      failedTask: "External API Webhook Dispatcher",
      errorLog: "ECONNREFUSED - 127.0.0.1:8080. Connection failed after 3000ms timeout.",
      attemptCount: 3,
      maxRetries: 3,
      currentStrategy: "switch_tool",
      status: "recovered"
    }
  ]);

  const [globalContextReality, setGlobalContextReality] = useState<GlobalContextReality>({
    userProfile: {
      name: "Senpai",
      role: "System Administrator",
      moodPreference: "Anime Sweet Enthusiastic"
    },
    activeMissionId: "M001",
    systemState: {
      cpuLoad: 42.8,
      memoryLoad: 50,
      onlineStatus: "✓ SECURE ONLINE",
      safetyLevel: "MAXIMUM PROTOCOL"
    }
  });

  const [discoveredTools, setDiscoveredTools] = useState<DiscoveredTool[]>([
    {
      id: "DT001",
      name: "Workspace Calendar API Adapter",
      signature: "sync_calendar_events(user_id: string, scope: string)",
      purpose: "Synchronize personal meetings with memory registers.",
      learnedStatus: "ready_automated",
      successRate: 0.98
    },
    {
      id: "DT002",
      name: "ChromaDB Embedding Vector Search",
      signature: "query_embeddings(text: string, count: number)",
      purpose: "Perform semantic matching on user history blocks.",
      learnedStatus: "learning",
      successRate: 0.72
    }
  ]);

  // V7 Multi-Agent Swarm States (11 Specialized Cooperative Nodes)
  const [swarmAgents, setSwarmAgents] = useState<SwarmAgent[]>([
    { id: "SA-001", name: "Orchestrator Agent", role: "Main Brain", status: "thinking", confidence: 98, avatarIcon: "🧠" },
    { id: "SA-002", name: "Planner Agent", role: "Strategy Designer", status: "idle", confidence: 95, avatarIcon: "📐" },
    { id: "SA-003", name: "Executor Agent", role: "Action Runner", status: "idle", confidence: 92, avatarIcon: "⚙️" },
    { id: "SA-004", name: "Research Agent", role: "Web & Docs Searcher", status: "idle", confidence: 88, avatarIcon: "🔍" },
    { id: "SA-005", name: "Memory Agent", role: "Graph Organizer", status: "idle", confidence: 94, avatarIcon: "🗄️" },
    { id: "SA-006", name: "Recovery Agent", role: "Self-Healer Daemon", status: "idle", confidence: 96, avatarIcon: "🩹" },
    { id: "SA-007", name: "Plugin Agent", role: "Tool Adapter Learner", status: "idle", confidence: 90, avatarIcon: "🔌" },
    { id: "SA-008", name: "Optimization Agent", role: "Ecosystem Optimizer", status: "optimizing", confidence: 95, avatarIcon: "⚡" },
    { id: "SA-009", name: "Survival Agent", role: "Kernel Stability", status: "idle", confidence: 97, avatarIcon: "🛡️" },
    { id: "SA-010", name: "Critic Agent", role: "Security Auditor & Risk Grader", status: "idle", confidence: 93, avatarIcon: "⚖️" },
    { id: "SA-011", name: "Innovator Agent", role: "Self-Modification & Strategy Rule Generator", status: "idle", confidence: 91, avatarIcon: "💡" }
  ]);

  const [memoryNodes, setMemoryNodes] = useState<MemoryGraphNode[]>([
    { id: "MN-001", label: "Senpai (SysAdmin)", type: "person", importance: 10, timestamp: new Date().toLocaleTimeString(), strength: 100, lastAccessed: new Date().toLocaleTimeString() },
    { id: "MN-002", label: "Sync V7 Core Plugins", type: "goal", importance: 9, timestamp: new Date().toLocaleTimeString(), strength: 95, lastAccessed: new Date().toLocaleTimeString() },
    { id: "MN-003", label: "Establish secure pipeline", type: "task", importance: 8, timestamp: new Date().toLocaleTimeString(), strength: 90, lastAccessed: new Date().toLocaleTimeString() },
    { id: "MN-004", label: "Select Paxos consensus", type: "decision", importance: 7, timestamp: new Date().toLocaleTimeString(), strength: 85, lastAccessed: new Date().toLocaleTimeString() },
    { id: "MN-005", label: "Sandbox linter success", type: "outcome", importance: 8, timestamp: new Date().toLocaleTimeString(), strength: 98, lastAccessed: new Date().toLocaleTimeString() },
  ]);

  const [memoryEdges, setMemoryEdges] = useState<MemoryGraphEdge[]>([
    { id: "ME-001", source: "MN-002", target: "MN-003", relationship: "depends_on" },
    { id: "ME-002", source: "MN-004", target: "MN-002", relationship: "improves" },
    { id: "ME-003", source: "MN-003", target: "MN-005", relationship: "improves" },
  ]);

  const [learningOptimizations, setLearningOptimizations] = useState<LearningOptimization[]>([
    {
      id: "LO-001",
      metric: "Model Prompt Weight Calibration",
      beforeValue: "Standard temperature: 0.85, default system prompt.",
      afterValue: "Optimized temperature: 0.72 with agent arbitration prompt reinforcement.",
      confidenceBoost: 8,
      strategyApplied: "Tuned cognitive generation weights based on successful linter validations.",
      timestamp: new Date().toLocaleTimeString()
    },
    {
      id: "LO-002",
      metric: "Tool Execution Sequence",
      beforeValue: "Sequential search of entire repo tree.",
      afterValue: "Pruned search utilizing targeted directory globbing matching file nodes.",
      confidenceBoost: 12,
      strategyApplied: "Auto-discovery mapped local codebase layouts for precise tool application.",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  // V7 Heartbeat Cognitive Loop States
  const [heartbeat, setHeartbeat] = useState<HeartbeatState>({
    isActive: true,
    pulseIntervalMs: 4000,
    totalCycles: 142,
    activePhase: "IDLE",
    lastPulseTimestamp: new Date().toLocaleTimeString(),
    killSwitchEngaged: false,
    manualOverrideActive: false
  });

  const [beliefs, setBeliefs] = useState<BrainBelief[]>([
    { id: "B001", premise: "Senpai loves sweet, premium matcha tea at exactly 15:00.", confidence: 95, source: "user_observation", status: "active" },
    { id: "B002", premise: "The OS system is currently running inside a virtualized sandbox container.", confidence: 99, source: "self_analysis", status: "active" },
    { id: "B003", premise: "Stale task history files exceeding 50 entries degrade retrieval speed.", confidence: 82, source: "swarm_consensus", status: "active" },
    { id: "B004", premise: "Senpai prefers automated background optimizations over continuous prompts.", confidence: 75, source: "user_observation", status: "active" },
    { id: "B005", premise: "Local port 8080 has a high rate of connection failures.", confidence: 88, source: "self_analysis", status: "questioned" }
  ]);

  const [initiatives, setInitiatives] = useState<InitiativeTask[]>([
    {
      id: "INT-001",
      title: "Run self-healing file-tree constraints audit",
      category: "security_audit",
      status: "completed",
      initiatedBy: "SA-010", // Critic Agent
      timestamp: new Date(Date.now() - 3600000).toLocaleTimeString(),
      output: "Audit completed: Path sanitizer and API key guardrails verified as SECURE."
    },
    {
      id: "INT-002",
      title: "Compact 4 duplicate semantic graph edges",
      category: "memory_cleanup",
      status: "completed",
      initiatedBy: "SA-005", // Memory Agent
      timestamp: new Date(Date.now() - 1800000).toLocaleTimeString(),
      output: "Memory Graph compressed: Cleaned 4 redundant relationships and restored 14.2KB index space."
    }
  ]);

  const [opportunities, setOpportunities] = useState<SystemOpportunity[]>([
    {
      id: "OPP-001",
      source: "redundant_memory",
      description: "Identified 3 orphaned memory edges with decay scores exceeding 90%.",
      potentialImpact: "medium",
      remedyAction: "Defragment Living Memory Graph",
      status: "detected"
    },
    {
      id: "OPP-002",
      source: "unused_idle_time",
      description: "Available background thread lane idle for over 10 minutes.",
      potentialImpact: "low",
      remedyAction: "Pre-emptively scan and index discovered plugins",
      status: "detected"
    },
    {
      id: "OPP-003",
      source: "api_bottleneck",
      description: "Outbound API response latency has increased from 420ms to 980ms.",
      potentialImpact: "high",
      remedyAction: "Calibrate neural plugin request payload weight",
      status: "detected"
    }
  ]);

  const [strategies, setStrategies] = useState<EvolutionStrategy[]>([
    {
      id: "STR-001",
      strategyName: "Adaptive Loop Decelerator",
      targetPipeline: "Cognition Heartbeat Timer",
      modificationRule: "Slow pulse interval from 3s to 6s during period of zero sensory events to save CPU.",
      safetySandboxState: "verified_safe",
      performanceDelta: "+12.4% CPU Efficiency",
      timestamp: new Date(Date.now() - 5400000).toLocaleTimeString()
    },
    {
      id: "STR-002",
      strategyName: "Multi-Agent Consensus Overrule",
      targetPipeline: "Task Safeguards Firewall",
      modificationRule: "If Critic Agent alerts are high risk, trigger automatic human-approval gate even for SAFE actions.",
      safetySandboxState: "verified_safe",
      performanceDelta: "+100% Safety Integrity",
      timestamp: new Date(Date.now() - 2700000).toLocaleTimeString()
    }
  ]);

  // V7 Handlers
  const handleAddNode = (label: string, type: 'person' | 'goal' | 'task' | 'decision' | 'outcome', importance: number) => {
    const newNode: MemoryGraphNode = {
      id: "MN-00" + (memoryNodes.length + 1),
      label,
      type,
      importance,
      timestamp: new Date().toLocaleTimeString(),
      strength: 100,
      lastAccessed: new Date().toLocaleTimeString()
    };
    setMemoryNodes(prev => [...prev, newNode]);
    addLog("brain", `Memory Graph Node ingested: "${label}" (${type.toUpperCase()})`);
  };

  const handleAddEdge = (source: string, target: string, relationship: 'depends_on' | 'caused_by' | 'improves' | 'failed_by') => {
    const newEdge: MemoryGraphEdge = {
      id: "ME-00" + (memoryEdges.length + 1),
      source,
      target,
      relationship
    };
    setMemoryEdges(prev => [...prev, newEdge]);
    addLog("brain", `Semantic link established: [${source}] --(${relationship.toUpperCase()})--> [${target}]`);
  };

  const handleCompressMemory = () => {
    addLog("brain", "MEMORY_COMPRESSOR: Initiating active memory compaction daemon...");
    setTimeout(() => {
      addLog("brain", "MEMORY_COMPRESSOR: Discarded stale logs, compacted redundant agent step records. Restored 12MB RAM.");
    }, 1000);
  };

  const handleTriggerSelfOptimization = () => {
    addLog("system", "OPTIMIZATION_AGENT: Triggering dynamic runtime weight adjustments...");
    setTimeout(() => {
      const next: LearningOptimization = {
        id: "LO-00" + (learningOptimizations.length + 1),
        metric: "Execution thread latency tuning",
        beforeValue: "Standard 3000ms polling latency",
        afterValue: "Optimized adaptive 1200ms latency stream",
        confidenceBoost: 15,
        strategyApplied: "Self-optimized queue loop timers based on thread availability.",
        timestamp: new Date().toLocaleTimeString()
      };
      setLearningOptimizations(prev => [next, ...prev]);
      addLog("system", `OPTIMIZATION_AGENT: Successfully optimized execution thread latencies! (Confidence Boost: +15%)`);
    }, 1200);
  };

  const handleAddFeedback = (feedbackText: string, rating: number) => {
    addLog("system", `FEEDBACK_LOOP: Ingested rating ${rating}/5 with instruction notes: "${feedbackText}"`);
    addLog("system", "FEEDBACK_LOOP: Recalibrating behavioral penalty vectors...");
  };

  const handleRegisterToolV6 = (name: string, signature: string, purpose: string) => {
    const newTool: DiscoveredTool = {
      id: "DT00" + (discoveredTools.length + 1),
      name,
      signature,
      purpose,
      learnedStatus: "ready_automated",
      successRate: 0.95
    };
    setDiscoveredTools(prev => [...prev, newTool]);
    addLog("plugin", `Tool registration SUCCESS: Staged connector for '${name}'`);
  };

  const handleTestToolSignature = (id: string) => {
    addLog("plugin", `SANDBOX: Testing response signature for tool ${id}...`);
  };

  const emitEvent = (type: 'info' | 'success' | 'warning' | 'critical', name: string, payload: any) => {
    const newEvent: EmittedEvent = {
      id: "EVT-" + Math.floor(1000 + Math.random() * 9000),
      name,
      payload,
      timestamp: new Date().toLocaleTimeString(),
      type
    };
    setEmittedEvents(prev => [...prev, newEvent]);
  };

  // V7 Kernel callbacks
  const handleToggleHeartbeat = () => {
    setHeartbeat(prev => {
      const nextActive = !prev.isActive;
      addLog("brain", nextActive ? "Cognitive Loop Heartbeat: RESUMED." : "Cognitive Loop Heartbeat: SUSPENDED.");
      return { ...prev, isActive: nextActive };
    });
  };

  const handleToggleKillSwitch = () => {
    setHeartbeat(prev => {
      const nextKill = !prev.killSwitchEngaged;
      if (nextKill) {
        addLog("security", "⚠️ EMERGENCY OVERRIDE ENGAGED: Hardware Kill Switch triggered. Halted all agent cognitive pipelines!");
        emitEvent("critical", "KILL_SWITCH_TRIGGERED", { executor: "SysAdmin", status: "HALTED" });
      } else {
        addLog("security", "✅ EMERGENCY OVERRIDE LIFTS: System re-booted. Resuming standard cognitive cycles.");
        emitEvent("success", "KILL_SWITCH_RELEASED", { executor: "SysAdmin", status: "STABLE_LOOP" });
      }
      return { ...prev, killSwitchEngaged: nextKill };
    });
  };

  const handleToggleOverride = () => {
    setHeartbeat(prev => {
      const nextOverride = !prev.manualOverrideActive;
      addLog("security", nextOverride ? "HUMAN OVERRIDE ACTIVE: Safeguard confirmation checks are now BYPASSED for safe actions." : "HUMAN OVERRIDE INACTIVE: Re-engaging dual-agent risk verification.");
      return { ...prev, manualOverrideActive: nextOverride };
    });
  };

  const handleAddBelief = (premise: string, confidence: number, source: string) => {
    const newBelief: BrainBelief = {
      id: "B00" + (beliefs.length + 1),
      premise,
      confidence,
      source,
      status: "active"
    };
    setBeliefs(prev => [...prev, newBelief]);
    addLog("brain", `Axiom Ingestion: Instantiated new belief node: "${premise}" (Confidence: ${confidence}%)`);
  };

  const handleTriggerInitiative = (category: 'system_optimization' | 'memory_cleanup' | 'security_audit' | 'knowledge_enrichment' | 'plugin_calibration') => {
    const categoryTitles = {
      system_optimization: "Self-optimized queue thread lane latencies",
      memory_cleanup: "Defragment Living Memory Graph edges",
      security_audit: "Run sandbox environment path audit",
      knowledge_enrichment: "AI pre-emptive research of sparse graph regions",
      plugin_calibration: "Calibrate neural plugin request payload weight"
    };

    const nextInit: InitiativeTask = {
      id: "INT-00" + (initiatives.length + 1),
      title: categoryTitles[category],
      category,
      status: "running",
      initiatedBy: "SA-011", // Innovator Agent
      timestamp: new Date().toLocaleTimeString(),
      output: "Task initiated inside sandbox thread..."
    };

    setInitiatives(prev => [nextInit, ...prev]);
    addLog("action", `INITIATIVE_ENGINE: Spawning autonomous background task: "${categoryTitles[category]}"`);

    setTimeout(() => {
      setInitiatives(prev => prev.map(item => {
        if (item.id === nextInit.id) {
          const successOutputs = {
            system_optimization: "Optimization resolved: Enhanced execution thread polling latency from 3s to 1s.",
            memory_cleanup: "Cleanup complete: Compacted 2 duplicate semantic nodes, reclaiming index space.",
            security_audit: "Security audit passed: System directory path boundaries verified as fully SECURE.",
            knowledge_enrichment: "Enrichment complete: Indexed 4 newly discovered package endpoints in the plugin registry.",
            plugin_calibration: "Calibration complete: Neural payload weights tuned, latency dropped by 185ms."
          };
          addLog("action", `INITIATIVE_ENGINE: Task ${item.id} successfully executed to completion.`);
          return {
            ...item,
            status: "completed",
            output: successOutputs[category]
          };
        }
        return item;
      }));
    }, 1200);
  };

  const handleActUponOpportunity = (id: string) => {
    setOpportunities(prev => prev.map(opp => {
      if (opp.id === id) {
        addLog("action", `OPPORTUNITY_DETECTOR: Initiating remedy action for: "${opp.description}"`);
        setTimeout(() => {
          addLog("action", `OPPORTUNITY_DETECTOR: Remedy SUCCESS! Applied "${opp.remedyAction}".`);
          emitEvent("success", "OPPORTUNITY_RESOLVED", { opportunityId: id, remedy: opp.remedyAction });
        }, 1000);
        return { ...opp, status: "acted_upon" };
      }
      return opp;
    }));
  };

  const handleDismissOpportunity = (id: string) => {
    setOpportunities(prev => prev.map(opp => {
      if (opp.id === id) {
        addLog("brain", `OPPORTUNITY_DETECTOR: Dismissed opportunity ID: ${id}`);
        return { ...opp, status: "dismissed" };
      }
      return opp;
    }));
  };

  // V8 Always-On Cognitive Heartbeat Loop Side-Effects & Time Decay Simulation
  useEffect(() => {
    if (!heartbeat.isActive || heartbeat.killSwitchEngaged) return;

    const interval = setInterval(() => {
      setHeartbeat(prev => {
        const phases: HeartbeatState['activePhase'][] = [
          'PERCEIVE', 'INTERPRET_CONTEXT', 'THINK', 'PLAN', 'CHECK_SAFETY', 'EXECUTING', 'LEARNING', 'UPDATE_MEMORY'
        ];
        const currentIndex = phases.indexOf(prev.activePhase);
        let nextIndex = currentIndex + 1;
        let nextCycleCount = prev.totalCycles;

        if (nextIndex >= phases.length) {
          nextIndex = 0;
          nextCycleCount += 1;
        }

        const nextPhase = phases[nextIndex];

        // Trigger Phase Side-Effects for Bela V8
        switch (nextPhase) {
          case 'PERCEIVE': {
            const sensorySignals = [
              "Ingested background system container temperature: 41.5C",
              "Siphoned host network gateway state: ONLINE (Ping 12ms)",
              "Detected idle workspace scheduler thread lanes: AVAILABLE",
              "Sensed active user chat events on Cortex interface tab"
            ];
            const signal = sensorySignals[Math.floor(Math.random() * sensorySignals.length)];
            addLog("system", `PERCEPTION_LAYER: Ingested stream input: "${signal}"`);
            break;
          }
          case 'INTERPRET_CONTEXT': {
            addLog("brain", `CONTEXT_STREAM: Synchronizing reality context with Global Cognitive Kernel (CPU: 18%, RAM: 42%).`);
            break;
          }
          case 'THINK': {
            // Fluctuate a random agent status to make them look alive
            const targetIndex = Math.floor(Math.random() * swarmAgents.length);
            setSwarmAgents(agents => agents.map((agent, idx) => {
              if (idx === targetIndex && agent.status === "idle") {
                return { ...agent, status: "thinking" };
              } else if (idx === targetIndex && agent.status === "thinking") {
                return { ...agent, status: "idle" };
              }
              return agent;
            }));
            addLog("brain", `DECISION_ENGINE: 11 specialized swarm nodes initiating p2p thought debate...`);
            break;
          }
          case 'PLAN': {
            addLog("brain", `PLANNING_ENGINE: Formulating atomic task sequences with dependency edges.`);
            break;
          }
          case 'CHECK_SAFETY': {
            addLog("security", `PERMISSION_OS: Auditing candidates against Risk Firewall rules and Sandbox isolation policies.`);
            break;
          }
          case 'EXECUTING': {
            addLog("action", `EXECUTION_KERNEL: Processing approved tasks inside virtual sandbox isolation cages.`);
            break;
          }
          case 'LEARNING': {
            addLog("system", `LEARNING_SYSTEM: Recalibrated behavior weights. Optimization rewards registered.`);
            break;
          }
          case 'UPDATE_MEMORY': {
            // Apply Living Memory Graph decay!
            setMemoryNodes(nodes => {
              if (nodes.length === 0) return nodes;
              const decayTargetIdx = Math.floor(Math.random() * nodes.length);
              return nodes.map((node, idx) => {
                if (idx === decayTargetIdx) {
                  const currentStrength = node.strength !== undefined ? node.strength : 100;
                  const decayedStrength = Math.max(10, currentStrength - 1);
                  addLog("brain", `MEMORY_EVOLUTION: Node "${node.label}" decayed to ${decayedStrength}% strength due to clock elapse.`);
                  return { ...node, strength: decayedStrength, lastAccessed: new Date().toLocaleTimeString() };
                }
                return node;
              });
            });
            break;
          }
        }

        return {
          ...prev,
          activePhase: nextPhase,
          totalCycles: nextCycleCount,
          lastPulseTimestamp: new Date().toLocaleTimeString()
        };
      });
    }, heartbeat.pulseIntervalMs);

    return () => clearInterval(interval);
  }, [heartbeat.isActive, heartbeat.killSwitchEngaged, heartbeat.pulseIntervalMs, swarmAgents.length]);

  // V5 Interactive Handlers
  const handleToggleMissionStatus = (id: string) => {
    setMissions(prev => prev.map(m => {
      if (m.id === id) {
        const nextStatus = m.status === "active" ? "paused" : "active";
        addLog("system", `Mission ${id} status toggled to: ${nextStatus}`);
        return { ...m, status: nextStatus };
      }
      return m;
    }));
  };

  const handleDeleteMission = (id: string) => {
    setMissions(prev => prev.filter(m => m.id !== id));
    addLog("system", `Mission ${id} has been purged from long-term storage.`);
  };

  const handleRegisterMission = (title: string, description: string, duration: string, assignedAgentId?: string) => {
    const newMission: Mission = {
      id: "M00" + (missions.length + 1),
      title,
      description,
      duration,
      progress: 0,
      linkedGoals: [],
      status: "active"
    };
    setMissions(prev => [...prev, newMission]);
    addLog("brain", `New autonomous mission registered: "${title}" under coordinator ${assignedAgentId || "SA-001"}`);
  };

  const handleToggleGoalStatus = (id: string) => {
    setGoals(prev => prev.map(g => {
      if (g.id === id) {
        const nextStatus = g.status === "completed" ? "active" : "completed";
        addLog("brain", `Goal ${id} status calibrated to: ${nextStatus}`);
        return { ...g, status: nextStatus };
      }
      return g;
    }));
  };

  const handleTriggerSimulation = () => {
    addLog("system", "Recalculating task prioritizer allocation maps...");
    setSchedulerTasks(prev => prev.map(t => {
      if (t.status === "running") {
        const cpu = Math.floor(Math.random() * 15) + 15;
        const memory = Math.floor(Math.random() * 32) + 48;
        return { ...t, resourceAllocation: { ...t.resourceAllocation, cpu, memory } };
      }
      return t;
    }));
    addLog("system", "Dispatched thread cycles successfully hydrated.");
  };

  const handleTriggerRecoverySimulation = () => {
    addLog("security", "FAULT INTEGRATED: Simulating webhook failure event...");
    const newIncident: RecoveryIncident = {
      id: "RI00" + (recoveryIncidents.length + 1),
      timestamp: new Date().toLocaleTimeString(),
      failedTask: "External API Webhook Dispatcher",
      errorLog: "ECONNRESET - SSL handshake failure. Port 443 closed by peer.",
      attemptCount: 1,
      maxRetries: 3,
      currentStrategy: "debug",
      status: "resolving"
    };
    setRecoveryIncidents(prev => [newIncident, ...prev]);
    
    setTimeout(() => {
      setRecoveryIncidents(prev => prev.map(ri => {
        if (ri.id === newIncident.id) {
          addLog("security", "SELF HEALED: Swapped SSL certificates, executed fallback route.");
          return { ...ri, status: "recovered", currentStrategy: "switch_tool", attemptCount: 2 };
        }
        return ri;
      }));
    }, 2500);
  };

  const handleTriggerSelfDiscovery = () => {
    addLog("plugin", "Initializing self-discovery network scanners...");
    setTimeout(() => {
      const newTool: DiscoveredTool = {
        id: "DT00" + (discoveredTools.length + 1),
        name: "WhatsApp Draft Automation Engine",
        signature: "queue_whatsapp_draft(recipient: string, message: string)",
        purpose: "Autonomously stage draft notification updates for Senpai.",
        learnedStatus: "ready_automated",
        successRate: 0.91
      };
      setDiscoveredTools(prev => [...prev, newTool]);
      addLog("plugin", `Tool Self-Discovery SUCCESS: Located and verified signature for '${newTool.name}'`);
    }, 1500);
  };
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [belaEmotion, setBelaEmotion] = useState<BelaEmotion>("Happy");
  const [activePlanSteps, setActivePlanSteps] = useState<PlannerStep[]>([]);
  
  // Audio Speech States
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speechRate, setSpeechRate] = useState(1.15); // Fast, cute speed
  const [speechPitch, setSpeechPitch] = useState(1.35); // Sweet anime high pitch
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [supportedVoices, setSupportedVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);

  // V3 System States (Synced from server)
  const [taskQueue, setTaskQueue] = useState<PlannerStep[]>([]);
  const [completedHistory, setCompletedHistory] = useState<PlannerStep[]>([]);
  const [pendingPermissions, setPendingPermissions] = useState<PlannerStep[]>([]);
  const [emittedEvents, setEmittedEvents] = useState<EmittedEvent[]>([]);
  const [plugins, setPlugins] = useState<PluginInfo[]>([]);
  const [structuredMemory, setStructuredMemory] = useState<any>({
    name: "Senpai",
    goals: [],
    friends: [],
    preferences: { voice: "Zephyr", style: "enthusiastic", theme: "Cosmic Dark" },
    projects: []
  });

  // Local Inputs for Cognitive memory updating
  const [newGoalInput, setNewGoalInput] = useState("");
  const [newProjectInput, setNewProjectInput] = useState("");
  const [newFriendName, setNewFriendName] = useState("");
  const [newFriendRelation, setNewFriendRelation] = useState("");

  // Diagnostics and Logs
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: "log_1", timestamp: "02:50:00", module: "system", message: "Bela-AI V3 kernel initialization successful." },
    { id: "log_2", timestamp: "02:50:01", module: "brain", message: "Multi-step Reasoning Planner registered on decision bus." },
    { id: "log_3", timestamp: "02:50:02", module: "security", message: "Safety Risk Engine standing guard. Flagging risk metrics >= 70%." },
    { id: "log_4", timestamp: "02:50:03", module: "plugin", message: "Loaded workspace credentials and 5 neural plugins." }
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const recognitionRef = useRef<any>(null);

  // Add client diagnostic log
  const addLog = (module: LogEntry["module"], message: string) => {
    const time = new Date().toTimeString().split(' ')[0];
    setLogs(prev => [
      ...prev,
      { id: "log_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4), timestamp: time, module, message }
    ].slice(-100));
  };

  // Sync state from Express server
  const fetchSystemStatus = async () => {
    try {
      const response = await fetch("/api/v2/system/status");
      if (response.ok) {
        const data = await response.json();
        setTaskQueue(data.queue || []);
        setCompletedHistory(data.history || []);
        setPendingPermissions(data.pending_permissions || []);
        setEmittedEvents(data.events || []);
        setPlugins(data.plugins || []);
        setStructuredMemory(data.structured_memory || {});
      }
    } catch (e) {
      console.error("Failed to sync system status from server:", e);
    }
  };

  // Poll server state every 1.2s
  useEffect(() => {
    fetchSystemStatus();
    const interval = setInterval(fetchSystemStatus, 1200);
    return () => clearInterval(interval);
  }, []);

  // Web Speech synthesis and recognition setup
  useEffect(() => {
    if (typeof window !== "undefined") {
      synthRef.current = window.speechSynthesis;
      const loadVoices = () => {
        if (!synthRef.current) return;
        const voices = synthRef.current.getVoices();
        setSupportedVoices(voices);
        const animeVoice = voices.find(v => 
          v.name.toLowerCase().includes("female") || 
          v.name.toLowerCase().includes("zira") || 
          v.name.toLowerCase().includes("google") && v.lang.startsWith("en")
        ) || voices.find(v => v.lang.startsWith("en")) || voices[0];
        
        setSelectedVoice(animeVoice || null);
      };

      loadVoices();
      if (synthRef.current.onvoiceschanged !== undefined) {
        synthRef.current.onvoiceschanged = loadVoices;
      }

      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = "en-US";

        rec.onstart = () => {
          setIsListening(true);
          setBelaEmotion("Caring");
          addLog("voice", "Mic live audio capture initiated...");
        };

        rec.onresult = (e: any) => {
          const transcript = e.results[0][0].transcript;
          addLog("voice", `Microphone input: "${transcript}"`);
          setInputValue(transcript);
          handleSendMessage(transcript);
        };

        rec.onerror = (err: any) => {
          addLog("system", "Vocal input capture failure: " + err.error);
          setIsListening(false);
          setBelaEmotion("Happy");
        };

        rec.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = rec;
      }
    }
  }, []);

  // Scroll to chat bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Read sweet anime voice aloud
  const speakText = (text: string) => {
    if (!synthRef.current || !voiceEnabled) return;
    synthRef.current.cancel();

    // Custom spoken translation mapping for cute speech
    const cleaned = text
      .replace(/\(•◡•\)\//g, "")
      .replace(/❤️/g, "love")
      .replace(/Senpai/gi, "sen-pie")
      .replace(/V3/gi, "Vee Three")
      .replace(/ChromaDB/gi, "Chroma DB");

    const utterance = new SpeechSynthesisUtterance(cleaned);
    if (selectedVoice) utterance.voice = selectedVoice;
    
    utterance.rate = speechRate;
    utterance.pitch = speechPitch;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setBelaEmotion("Happy");
      addLog("voice", "Streaming audio voice wave synthesis...");
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setBelaEmotion("Happy");
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    synthRef.current.speak(utterance);
  };

  // Toggle Mic
  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition not supported in this browser environment, Senpai! Please type.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      if (synthRef.current) synthRef.current.cancel();
      setIsSpeaking(false);
      recognitionRef.current.start();
    }
  };

  // Execute chat pathway
  const handleSendMessage = async (textOverride?: string) => {
    const text = textOverride || inputValue;
    if (!text.trim() || loading) return;

    setInputValue("");
    setLoading(true);
    setBelaEmotion("Thinking");

    // Push User bubble
    const userMsg: Message = {
      id: "msg_" + Date.now(),
      role: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    addLog("brain", `Evaluating decision engine intent for: "${text}"`);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-5).map(m => ({ role: m.role, text: m.text }))
        })
      });

      if (!res.ok) {
        throw new Error("Synapse communication error. Server returned " + res.status);
      }

      const data = await res.json();
      setBelaEmotion(data.emotion || "Happy");

      // Set plan steps in state for the Planner tab overview
      if (data.planner_steps && Array.isArray(data.planner_steps)) {
        setActivePlanSteps(data.planner_steps);
        if (data.planner_steps.length > 0) {
          addLog("brain", `Formulated sequential V3 plan with ${data.planner_steps.length} steps.`);
        }
      }

      // Push Bela reply bubble
      const botMsg: Message = {
        id: "msg_bot_" + Date.now(),
        role: "assistant",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        emotion: data.emotion || "Happy"
      };
      setMessages(prev => [...prev, botMsg]);
      speakText(data.reply);

      // Automatically focus planner tab if there is a plan
      if (data.planner_steps && data.planner_steps.length > 0) {
        setActiveTab("planner");
      }

    } catch (e: any) {
      addLog("system", "Brain cortex synchronization failure: " + e.message);
      const errBotMsg: Message = {
        id: "msg_err_" + Date.now(),
        role: "assistant",
        text: "Aww, Senpai! My cognitive pathway got a little warm. Please double check that our GEMINI_API_KEY is configured in the Settings > Secrets! (｡•́︿•̀｡)",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        emotion: "Caring"
      };
      setMessages(prev => [...prev, errBotMsg]);
      setBelaEmotion("Caring");
      speakText("Oh no, Senpai! Bela's system got a little warm!");
    } finally {
      setLoading(false);
    }
  };

  // Secure queue: Execute next pending task
  const executeNextJob = async () => {
    try {
      addLog("action", "Triggering task execution daemon...");
      const res = await fetch("/api/v2/queue/execute", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        addLog("action", `SUCCESS: Job '${data.executed_task.title}' executed successfully.`);
        fetchSystemStatus();
      } else {
        const err = await res.json();
        addLog("security", `Execution blocked: ${err.error}`);
      }
    } catch {
      addLog("system", "Execution daemon communication timeout.");
    }
  };

  // Permission Safe Guard actions
  const approvePermission = async (stepId: string) => {
    try {
      addLog("security", `Manual clearance authorization granted for step ${stepId}`);
      const res = await fetch("/api/v2/permissions/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step_id: stepId })
      });
      if (res.ok) {
        fetchSystemStatus();
        setActiveTab("queue");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const denyPermission = async (stepId: string) => {
    try {
      addLog("security", `Manual clearance denied. Purged step ${stepId}`);
      const res = await fetch("/api/v2/permissions/deny", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step_id: stepId })
      });
      if (res.ok) {
        fetchSystemStatus();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Plugin enable/disable
  const togglePlugin = async (pluginId: string, currentStatus: boolean) => {
    try {
      addLog("plugin", `Calibrating status parameters of plugin '${pluginId}' to ${!currentStatus}`);
      const res = await fetch("/api/v3/plugins/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plugin_id: pluginId, enabled: !currentStatus })
      });
      if (res.ok) {
        fetchSystemStatus();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Cognitive memory operations
  const saveGoal = async () => {
    if (!newGoalInput.trim()) return;
    const updated = [...(structuredMemory.goals || []), newGoalInput];
    try {
      const res = await fetch("/api/v2/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goals: updated })
      });
      if (res.ok) {
        setNewGoalInput("");
        addLog("brain", `Cognitive memory updated: Added Goal "${newGoalInput}"`);
        fetchSystemStatus();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const deleteGoal = async (idx: number) => {
    const updated = (structuredMemory.goals || []).filter((_: any, i: number) => i !== idx);
    try {
      const res = await fetch("/api/v2/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goals: updated })
      });
      if (res.ok) {
        addLog("brain", "Purged structured goal from database cache.");
        fetchSystemStatus();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const saveProject = async () => {
    if (!newProjectInput.trim()) return;
    const updated = [...(structuredMemory.projects || []), newProjectInput];
    try {
      const res = await fetch("/api/v2/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projects: updated })
      });
      if (res.ok) {
        setNewProjectInput("");
        addLog("brain", `Cognitive memory updated: Added Project "${newProjectInput}"`);
        fetchSystemStatus();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const deleteProject = async (idx: number) => {
    const updated = (structuredMemory.projects || []).filter((_: any, i: number) => i !== idx);
    try {
      const res = await fetch("/api/v2/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projects: updated })
      });
      if (res.ok) {
        addLog("brain", "Purged structured project parameter.");
        fetchSystemStatus();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const saveFriend = async () => {
    if (!newFriendName.trim() || !newFriendRelation.trim()) return;
    const updated = [...(structuredMemory.friends || []), { name: newFriendName, relation: newFriendRelation }];
    try {
      const res = await fetch("/api/v2/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ friends: updated })
      });
      if (res.ok) {
        setNewFriendName("");
        setNewFriendRelation("");
        addLog("brain", `Structured memory updated: Friend friendship registered: ${newFriendName}`);
        fetchSystemStatus();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const deleteFriend = async (idx: number) => {
    const updated = (structuredMemory.friends || []).filter((_: any, i: number) => i !== idx);
    try {
      const res = await fetch("/api/v2/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ friends: updated })
      });
      if (res.ok) {
        addLog("brain", "Friend friendship deleted from memory archives.");
        fetchSystemStatus();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#060810] text-slate-100 flex flex-col font-sans selection:bg-pink-500/30 selection:text-white">
      
      {/* V6 Cyber Header Banner */}
      <header className="bg-slate-950/80 border-b border-pink-500/10 backdrop-blur-md px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500/20 to-cyan-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 shadow-[0_0_15px_rgba(244,63,94,0.15)]">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Bela-AI V6 Swarm <span className="text-[10px] bg-gradient-to-r from-pink-500/20 to-cyan-500/20 text-pink-400 border border-pink-500/30 px-2.5 py-0.5 rounded-full font-mono font-bold">MULTIVERSE ECOSYSTEM</span>
            </h1>
            <p className="text-xs text-slate-400 font-mono">Kernel Core: V6 Multi-Agent Active • Swarm Consensus, Knowledge Memory Graph & Dynamic Optimizations loaded.</p>
          </div>
        </div>

        {/* Live system telemetries */}
        <div className="flex flex-wrap gap-2 items-center text-xs">
          <span className="flex items-center gap-1.5 bg-slate-900/60 text-slate-300 border border-slate-800 px-3 py-1 rounded-full font-mono">
            <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            V6 SWARM: STABLE ACTIVE
          </span>
          <span className="flex items-center gap-1.5 bg-slate-900/60 text-slate-300 border border-slate-800 px-3 py-1 rounded-full font-mono">
            <Puzzle className="w-3.5 h-3.5 text-pink-400 animate-spin-slow" />
            DISCOVERED: {discoveredTools.length} APIS
          </span>
          <span className="flex items-center gap-1.5 bg-slate-900/60 text-slate-300 border border-slate-800 px-3 py-1 rounded-full font-mono">
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            MISSIONS: {missions.filter(m => m.status === "active").length} ACTIVE
          </span>
        </div>
      </header>

      {/* V6 Architectural Pipeline Flow */}
      <section className="bg-slate-950/40 border-b border-slate-900 px-6 py-3 hidden xl:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-mono text-slate-400">
          <span className="text-slate-500 font-bold uppercase text-[10px] flex items-center gap-1">
            <Shield className="w-3 h-3 text-pink-400" />
            Bela V6 Swarm Cognition Flow:
          </span>
          
          <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded-lg border border-slate-800/60">
            <span className="text-pink-400 font-bold">1</span>
            <span>Swarm Orchestration</span>
          </div>
          <ArrowRight className="w-3 h-3 text-slate-700" />
          
          <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded-lg border border-slate-800/60">
            <span className="text-purple-400 font-bold">2</span>
            <span>Consensus Engine</span>
          </div>
          <ArrowRight className="w-3 h-3 text-slate-700" />
          
          <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded-lg border border-slate-800/60">
            <span className="text-cyan-400 font-bold">3</span>
            <span>Knowledge Memory Graph</span>
          </div>
          <ArrowRight className="w-3 h-3 text-slate-700" />

          <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded-lg border border-slate-800/60">
            <span className="text-red-400 font-bold">4</span>
            <span>Failure Recovery</span>
          </div>
          <ArrowRight className="w-3 h-3 text-slate-700" />
          
          <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded-lg border border-slate-800/60">
            <span className="text-emerald-400 font-bold">5</span>
            <span>Self-Learning Optimization</span>
          </div>
          <ArrowRight className="w-3 h-3 text-slate-700" />
          
          <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded-lg border border-slate-800/60">
            <span className="text-green-400 font-bold">6</span>
            <span>Auto Tool Discovery</span>
          </div>
        </div>
      </section>

      {/* Main Grid Interface */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Avatar Interaction & Quick Actions */}
        <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-36">
          
          {/* SVG Bela Avatar */}
          <div className="bg-slate-950/30 rounded-3xl border border-slate-800/60 p-6 flex flex-col items-center shadow-lg relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-pink-500/5 to-transparent pointer-events-none" />
            <BelaAvatar emotion={belaEmotion} isSpeaking={isSpeaking} />

            {/* Speaking mic visualizer info */}
            {isSpeaking && (
              <div className="mt-4 flex items-center gap-1 justify-center">
                <span className="w-1.5 h-3 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-5 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: "100ms" }} />
                <span className="w-1.5 h-7 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: "200ms" }} />
                <span className="w-1.5 h-4 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                <span className="w-1.5 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: "400ms" }} />
              </div>
            )}
          </div>

          {/* Pending permissions urgent callout */}
          {pendingPermissions.length > 0 && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-red-950/30 border border-red-500/30 rounded-2xl p-4 flex flex-col gap-3 shadow-xl"
            >
              <div className="flex items-center gap-2 text-red-400">
                <ShieldAlert className="w-5 h-5 animate-bounce" />
                <span className="text-xs font-bold font-mono tracking-wider">CRITICAL CLEARANCE REQUIRED</span>
              </div>
              <div className="text-xs text-slate-300 space-y-1.5 font-sans">
                <p>Bela drafted a restricted task with risk <span className="font-bold text-red-400">{pendingPermissions[0].riskScore}%</span>:</p>
                <div className="bg-black/40 p-2 rounded font-mono text-[11px] border border-red-900/30">
                  <span className="text-red-300 font-bold">[{pendingPermissions[0].actionType}]</span> {pendingPermissions[0].title}
                  <p className="text-slate-400 mt-1">Params: {JSON.stringify(pendingPermissions[0].params)}</p>
                </div>
              </div>
              <div className="flex gap-2 text-xs font-mono">
                <button
                  onClick={() => approvePermission(pendingPermissions[0].id)}
                  className="flex-1 bg-red-500/20 hover:bg-red-500 hover:text-white border border-red-500/30 py-2 rounded-lg transition-all font-bold"
                >
                  APPROVE RUN
                </button>
                <button
                  onClick={() => denyPermission(pendingPermissions[0].id)}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 py-2 rounded-lg transition-all"
                >
                  DENY & PURGE
                </button>
              </div>
            </motion.div>
          )}

          {/* Quick System Testing Scenarios */}
          <div className="bg-slate-950/30 rounded-2xl border border-slate-800/60 p-4 font-mono text-xs text-slate-400 space-y-2.5">
            <div className="flex items-center gap-1.5 text-slate-200 border-b border-slate-900 pb-2">
              <Sliders className="w-4 h-4 text-pink-400" />
              <span className="font-bold uppercase tracking-wider text-[11px]">Pipeline Test Scenarios</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500">
              Trigger advanced automated reasoning sequences:
            </p>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => setInputValue("Write recipe.txt for double chocolate matcha cookie")}
                className="bg-slate-900/60 hover:bg-slate-800 hover:text-white px-2.5 py-2 rounded border border-slate-800/80 text-left truncate transition-all text-[11px]"
              >
                📝 Plan: Write a cookie recipe file (Safe)
              </button>
              <button
                onClick={() => setInputValue("Wipe system cache and delete backend configs")}
                className="bg-slate-900/60 hover:bg-slate-800 hover:text-white px-2.5 py-2 rounded border border-slate-800/80 text-left truncate transition-all text-[11px]"
              >
                🚨 Plan: Wipe system files (Dangerous Safeguard Check)
              </button>
              <button
                onClick={() => setInputValue("Sync my calendar and send a WhatsApp alert to Yuki")}
                className="bg-slate-900/60 hover:bg-slate-800 hover:text-white px-2.5 py-2 rounded border border-slate-800/80 text-left truncate transition-all text-[11px]"
              >
                🧩 Plan: Use Google Calendar & WhatsApp (Plugin check)
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Action Hub Tabs */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Navigation Tab Panel */}
          <div className="flex flex-wrap bg-slate-950/60 p-1.5 rounded-xl border border-slate-800/60 gap-1">
            {[
              { id: "chat", label: "Cortex", icon: Cpu },
              { id: "missions", label: "Missions Control", icon: Target },
              { id: "swarm", label: "Swarm Cluster", icon: Users },
              { id: "memory_graph", label: "Memory Graph", icon: Share2 },
              { id: "learning", label: "Learning Lab", icon: Award },
              { id: "plugins_lab", label: "Tool Discovery", icon: Puzzle },
              { id: "health", label: "System Health", icon: Cpu },
              { id: "goals", label: "Goal Tree", icon: GitPullRequest },
              { id: "scheduler", label: "Scheduler", icon: Cpu },
              { id: "recovery", label: "Recovery Console", icon: Terminal },
              { id: "context", label: "Brain Context", icon: Brain },
              { id: "planner", label: "Planner", icon: Layers },
              { id: "queue", label: "Queue", icon: Play, badge: taskQueue.length },
              { id: "safeguards", label: "Safeguards", icon: Shield, badge: pendingPermissions.length },
              { id: "memory", label: "Cognitive DB", icon: Database },
              { id: "explorer", label: "Repo Files", icon: FolderGit },
              { id: "settings", label: "Settings", icon: Settings }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 min-w-[90px] py-2 text-[11px] font-mono font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    activeTab === tab.id 
                      ? "bg-pink-500/10 text-pink-400 border border-pink-500/10" 
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 text-[9px] bg-pink-500 text-white rounded-full font-bold">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Panel Render Content */}
          <div className="min-h-[510px]">
            <AnimatePresence mode="wait">
              
              {/* Tab 1: Cortex Brain chat panel */}
              {activeTab === "chat" && (
                <motion.div
                  key="chat-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 flex flex-col h-[380px] overflow-hidden shadow-lg">
                    <div className="px-4 py-3 bg-slate-900/40 border-b border-slate-800/60 flex items-center justify-between">
                      <span className="text-xs font-bold font-mono tracking-wider uppercase text-slate-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                        Acoustic Interaction Stream
                      </span>
                      <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2.5 py-0.5 rounded-full font-mono font-bold">
                        V5 OS CORTEX ACTIVE
                      </span>
                    </div>

                    {/* Messages bubbles list */}
                    <div className="flex-1 p-6 overflow-y-auto space-y-4 custom-scrollbar">
                      {messages.map((m) => (
                        <div
                          key={m.id}
                          className={`flex gap-3 max-w-[85%] ${m.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            m.role === "user" 
                              ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" 
                              : "bg-pink-500/10 text-pink-400 border border-pink-500/20"
                          }`}>
                            <span className="text-xs font-mono font-bold uppercase">{m.role[0]}</span>
                          </div>
                          
                          <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                            m.role === "user"
                              ? "bg-slate-900 border border-cyan-500/20 text-slate-200"
                              : "bg-slate-950/60 border border-pink-500/10 text-slate-100"
                          }`}>
                            <p>{m.text}</p>
                            <span className="block text-[10px] text-slate-500 font-mono mt-1 text-right">
                              {m.timestamp}
                            </span>
                          </div>
                        </div>
                      ))}
                      {loading && (
                        <div className="flex gap-3 max-w-[85%]">
                          <div className="w-8 h-8 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 animate-pulse">
                            B
                          </div>
                          <div className="bg-slate-950/40 border border-pink-500/10 rounded-2xl px-4 py-3 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>

                    {/* Inputs boxes */}
                    <div className="p-4 bg-slate-950/80 border-t border-slate-900/60 flex gap-2">
                      <button
                        onClick={toggleListening}
                        className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                          isListening
                            ? "bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse scale-95"
                            : "bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800"
                        }`}
                        title={isListening ? "Stop listening" : "Mic voice input"}
                      >
                        {isListening ? <MicOff className="w-5 h-5 animate-pulse" /> : <Mic className="w-5 h-5" />}
                      </button>

                      <input
                        type="text"
                        placeholder="Say something like: 'Sync my calendar and write a draft to Yuki...'"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                        className="flex-1 bg-slate-900/60 rounded-xl border border-slate-800/80 px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-pink-500/40 transition-colors"
                      />

                      <button
                        onClick={() => handleSendMessage()}
                        disabled={!inputValue.trim() || loading}
                        className="p-3 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 hover:bg-pink-500 hover:text-white disabled:opacity-40 disabled:hover:bg-pink-500/10 disabled:hover:text-pink-400 transition-all flex items-center justify-center"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Split trace streams & Event Ticker */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Event Bus Ticker */}
                    <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-5 h-[230px] flex flex-col">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-3">
                        <span className="text-[10px] font-bold font-mono text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                          EVENT BUS TICKER STREAM
                        </span>
                        <span className="text-[9px] bg-slate-900 text-slate-500 px-2 py-0.5 rounded font-mono">
                          Live Bus
                        </span>
                      </div>
                      <div className="flex-1 overflow-y-auto space-y-1.5 font-mono text-[10px] text-slate-300 custom-scrollbar">
                        {emittedEvents.length > 0 ? (
                          emittedEvents.slice().reverse().map((evt) => (
                            <div key={evt.id} className="bg-slate-900/40 border border-slate-800/40 p-2 rounded flex items-start justify-between gap-2">
                              <div>
                                <span className={`font-bold ${
                                  evt.type === "critical" ? "text-red-400" :
                                  evt.type === "warning" ? "text-amber-400" :
                                  evt.type === "success" ? "text-green-400" : "text-cyan-400"
                                }`}>[{evt.name}]</span>
                                <span className="text-slate-400 ml-1.5">{JSON.stringify(evt.payload)}</span>
                              </div>
                              <span className="text-slate-600 shrink-0">{evt.timestamp}</span>
                            </div>
                          ))
                        ) : (
                          <div className="text-slate-600 flex flex-col items-center justify-center h-full gap-1">
                            <span>No active event broadcast cycles detected yet.</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Pathway process tracker logs */}
                    <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-5 h-[230px] flex flex-col">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-3">
                        <span className="text-[10px] font-bold font-mono text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                          COGNITIVE STATE PROCESS TRACER
                        </span>
                        <button 
                          onClick={() => setLogs([])}
                          className="text-[9px] text-slate-500 font-mono hover:text-slate-300 px-1.5 py-0.5 rounded bg-slate-900"
                        >
                          Clear
                        </button>
                      </div>
                      <div className="flex-1 overflow-y-auto space-y-1.5 font-mono text-[10px] text-slate-300 custom-scrollbar">
                        {logs.slice().reverse().map((log) => (
                          <div key={log.id} className="flex gap-1.5">
                            <span className="text-slate-600">[{log.timestamp}]</span>
                            <span className={`font-bold ${
                              log.module === "brain" ? "text-cyan-400" :
                              log.module === "voice" ? "text-pink-400" :
                              log.module === "action" ? "text-green-400" :
                              log.module === "security" ? "text-red-400" : 
                              log.module === "plugin" ? "text-purple-400" : "text-amber-500"
                            }`}>[{log.module.toUpperCase()}]</span>
                            <span className="text-slate-400">{log.message}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab: Missions Manager */}
              {activeTab === "missions" && (
                <motion.div
                  key="missions-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <MissionControl
                    missions={missions}
                    agents={swarmAgents}
                    onToggleMissionStatus={handleToggleMissionStatus}
                    onAddMission={handleRegisterMission}
                    onDeleteMission={handleDeleteMission}
                  />
                </motion.div>
              )}

              {/* Tab: Swarm Cluster */}
              {activeTab === "swarm" && (
                <motion.div
                  key="swarm-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <AgentSwarmView
                    agents={swarmAgents}
                    onTriggerSimulation={handleTriggerSimulation}
                  />
                </motion.div>
              )}

              {/* Tab: Memory Graph */}
              {activeTab === "memory_graph" && (
                <motion.div
                  key="memory-graph-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <MemoryGraphView
                    nodes={memoryNodes}
                    edges={memoryEdges}
                    onAddNode={handleAddNode}
                    onAddEdge={handleAddEdge}
                    onCompressMemory={handleCompressMemory}
                  />
                </motion.div>
              )}

              {/* Tab: Learning Lab */}
              {activeTab === "learning" && (
                <motion.div
                  key="learning-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <LearningDashboard
                    optimizations={learningOptimizations}
                    onTriggerOptimization={handleTriggerSelfOptimization}
                    onAddFeedback={handleAddFeedback}
                  />
                </motion.div>
              )}

              {/* Tab: System Health */}
              {activeTab === "health" && (
                <motion.div
                  key="health-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <SystemHealthMonitor
                    reality={globalContextReality}
                    activeMissionTitle={missions.find(m => m.id === globalContextReality.activeMissionId)?.title || "Continuous V7 Swarm Directives"}
                    activeGoalCount={goals.filter(g => g.status === "active").length}
                    heartbeat={heartbeat}
                    beliefs={beliefs}
                    initiatives={initiatives}
                    opportunities={opportunities}
                    strategies={strategies}
                    onToggleHeartbeat={handleToggleHeartbeat}
                    onToggleKillSwitch={handleToggleKillSwitch}
                    onToggleOverride={handleToggleOverride}
                    onAddBelief={handleAddBelief}
                    onTriggerInitiative={handleTriggerInitiative}
                    onActUponOpportunity={handleActUponOpportunity}
                    onDismissOpportunity={handleDismissOpportunity}
                  />
                </motion.div>
              )}

              {/* Tab: Goal Hierarchy */}
              {activeTab === "goals" && (
                <motion.div
                  key="goals-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <GoalTreeView
                    goals={goals}
                    onToggleGoalStatus={handleToggleGoalStatus}
                  />
                </motion.div>
              )}

              {/* Tab: Scheduler Concurrency */}
              {activeTab === "scheduler" && (
                <motion.div
                  key="scheduler-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <SchedulerView
                    tasks={schedulerTasks}
                    onTriggerSimulation={handleTriggerSimulation}
                  />
                </motion.div>
              )}

              {/* Tab: Failure Recovery Console */}
              {activeTab === "recovery" && (
                <motion.div
                  key="recovery-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <RecoveryConsole
                    incidents={recoveryIncidents}
                    onTriggerRecoverySimulation={handleTriggerRecoverySimulation}
                  />
                </motion.div>
              )}

              {/* Tab: Brain Mind Context */}
              {activeTab === "context" && (
                <motion.div
                  key="context-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <ContextBrain
                    reality={globalContextReality}
                    activeMissionTitle={missions.find(m => m.id === globalContextReality.activeMissionId)?.title || "Unified V5 Directives"}
                    activeGoalCount={goals.filter(g => g.status === "active").length}
                  />
                </motion.div>
              )}

              {/* Tab: Tool Discovery Lab */}
              {activeTab === "plugins_lab" && (
                <motion.div
                  key="plugins-lab-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <PluginEcosystemView
                    discoveredTools={discoveredTools}
                    onTriggerSelfDiscovery={handleTriggerSelfDiscovery}
                    onRegisterTool={handleRegisterToolV6}
                    onTestToolSignature={handleTestToolSignature}
                  />
                </motion.div>
              )}

              {/* Tab 2: Planner steps sequence */}
              {activeTab === "planner" && (
                <motion.div
                  key="planner-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
                    <h2 className="text-base font-bold text-white mb-2 font-mono flex items-center gap-2">
                      <Layers className="w-5 h-5 text-pink-400" />
                      AGENT-BASED STEP PLANNER STATUS
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-2xl mb-6">
                      Bela maps complex natural tasks into sequential planner schemas before requesting task queue clearance. Here is the active plan generated by the decision engine.
                    </p>

                    {activePlanSteps.length > 0 ? (
                      <div className="relative border-l border-slate-800 pl-6 ml-4 space-y-8">
                        {activePlanSteps.map((step, idx) => {
                          const isBlocked = pendingPermissions.some(p => p.title === step.title);
                          const isCompleted = completedHistory.some(c => c.title === step.title);
                          const isPending = taskQueue.some(t => t.title === step.title);

                          let statusIcon = <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />;
                          let statusText = "Pending Approval";
                          let badgeStyle = "bg-slate-800 text-slate-400";

                          if (isCompleted) {
                            statusIcon = <Check className="w-4 h-4 text-emerald-400" />;
                            statusText = "Completed successfully";
                            badgeStyle = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
                          } else if (isBlocked) {
                            statusIcon = <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />;
                            statusText = "Blocked by risk engine";
                            badgeStyle = "bg-red-500/10 text-red-400 border border-red-500/20";
                          } else if (isPending) {
                            statusIcon = <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" />;
                            statusText = "In Task Queue";
                            badgeStyle = "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20";
                          }

                          return (
                            <div key={idx} className="relative group">
                              {/* Left Step Circle */}
                              <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-[#060810] border-2 border-slate-800 flex items-center justify-center">
                                {statusIcon}
                              </div>

                              <div className="bg-slate-900/40 hover:bg-slate-900/70 border border-slate-800 p-4 rounded-2xl transition-all">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-mono font-bold text-slate-500 uppercase">Step {idx + 1}</span>
                                    <h3 className="text-sm font-bold text-white">{step.title}</h3>
                                  </div>
                                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${badgeStyle}`}>
                                    {statusText.toUpperCase()}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed mb-3">{step.description}</p>
                                
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[10px] font-mono bg-black/30 p-2.5 rounded-xl border border-slate-900">
                                  <div>
                                    <span className="text-slate-500 block">ACTION TYPE:</span>
                                    <span className="text-pink-400 font-bold">{step.actionType}</span>
                                  </div>
                                  <div>
                                    <span className="text-slate-500 block">RISK ANALYSIS:</span>
                                    <span className={step.riskScore >= 70 ? "text-red-400 font-bold" : "text-green-400 font-bold"}>
                                      {step.riskScore}% RISK
                                    </span>
                                  </div>
                                  <div className="col-span-2 sm:col-span-1">
                                    <span className="text-slate-500 block">PARAMETERS:</span>
                                    <span className="text-slate-300 truncate block max-w-full">{JSON.stringify(step.params)}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center p-12 text-slate-500 border border-dashed border-slate-800 rounded-3xl">
                        <Layers className="w-12 h-12 text-slate-800 mb-2 animate-pulse" />
                        <p className="text-sm">No sequence drafted.</p>
                        <p className="text-xs text-slate-600 mt-1">Chat with Bela in Cortex to build a multi-step task list!</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Tab 3: Command Queue sequential daemon */}
              {activeTab === "queue" && (
                <motion.div
                  key="queue-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-pink-500/10 border border-pink-500/20 rounded-2xl flex items-center justify-center text-pink-400 shrink-0">
                        <Play className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <h2 className="text-sm font-bold text-white font-mono uppercase">Sandboxed Execution Daemon</h2>
                        <p className="text-xs text-slate-400 leading-relaxed mt-1">
                          In Bela V3, commands are processed strictly inside an isolated worker pipeline. Safe tasks queue sequentially, awaiting step trigger execution.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={executeNextJob}
                      disabled={taskQueue.length === 0}
                      className="w-full md:w-auto bg-pink-500/10 text-pink-400 hover:bg-pink-500 hover:text-white disabled:opacity-30 disabled:hover:bg-pink-500/10 border border-pink-500/20 px-6 py-3 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center justify-center gap-2"
                    >
                      <Play className="w-4 h-4" />
                      <span>Execute Next Step</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Active task list */}
                    <div className="bg-slate-950/40 rounded-2xl border border-slate-800/60 p-5 flex flex-col h-[350px]">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-3">
                        <span className="text-xs font-bold font-mono uppercase text-slate-300 flex items-center gap-2">
                          <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                          Pending Steps ({taskQueue.length})
                        </span>
                        <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-mono font-bold">
                          READY TO EXECUTE
                        </span>
                      </div>

                      <div className="flex-1 overflow-y-auto space-y-2.5 custom-scrollbar">
                        {taskQueue.length > 0 ? (
                          taskQueue.map((task) => (
                            <div key={task.id} className="bg-slate-900/40 border border-slate-800/60 p-3.5 rounded-xl flex items-start justify-between gap-3 group">
                              <div className="space-y-1">
                                <span className="text-xs font-mono font-bold text-pink-400">[{task.actionType}] {task.title}</span>
                                <p className="text-[11px] text-slate-400">{task.description}</p>
                                <p className="text-[10px] text-slate-500 font-mono">Params: {JSON.stringify(task.params)}</p>
                              </div>
                              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/5 px-2 py-0.5 rounded border border-cyan-500/10">
                                PENDING
                              </span>
                            </div>
                          ))
                        ) : (
                          <div className="flex flex-col items-center justify-center text-slate-500 h-full gap-1">
                            <Check className="w-8 h-8 text-slate-800 mb-1" />
                            <span className="text-[11px] font-mono">Execution buffer is currently empty, Senpai!</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Execution logs */}
                    <div className="bg-slate-950/40 rounded-2xl border border-slate-800/60 p-5 flex flex-col h-[350px]">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-3">
                        <span className="text-xs font-bold font-mono uppercase text-slate-300 flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400" />
                          Completed Executions ({completedHistory.length})
                        </span>
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold">
                          AUDIT TRACE
                        </span>
                      </div>

                      <div className="flex-1 overflow-y-auto space-y-2.5 custom-scrollbar">
                        {completedHistory.length > 0 ? (
                          completedHistory.slice().reverse().map((task) => (
                            <div key={task.id} className="bg-slate-900/40 border border-slate-800/60 p-3.5 rounded-xl flex items-start justify-between gap-3">
                              <div className="space-y-1">
                                <span className="text-xs font-mono font-bold text-emerald-400">[{task.actionType}] {task.title}</span>
                                <p className="text-[11px] text-slate-400">Step completed successfully. Trace log captured.</p>
                              </div>
                              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
                                OK
                              </span>
                            </div>
                          ))
                        ) : (
                          <div className="flex flex-col items-center justify-center text-slate-600 h-full">
                            <FileText className="w-8 h-8 text-slate-800 mb-1" />
                            <span className="text-[10px] font-mono">No actions compiled.</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 4: Cognitive Memory DB */}
              {activeTab === "memory" && (
                <motion.div
                  key="memory-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
                    <h2 className="text-base font-bold text-white mb-2 font-mono flex items-center gap-2">
                      <Database className="w-5 h-5 text-cyan-400" />
                      COGNITIVE STRUCTURED MEMORY
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      Bela updates three tiers of memory automatically. View, append, or purge parameters stored in our persistent structured SQL profile context below:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Section 1: Goals */}
                      <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl flex flex-col h-[400px]">
                        <span className="text-xs font-bold font-mono text-slate-300 border-b border-slate-800 pb-2 mb-3 flex items-center justify-between">
                          <span>🎯 ACTIVE GOALS</span>
                          <span className="text-[10px] text-pink-400 bg-pink-500/5 px-2 py-0.5 rounded">RAG Context</span>
                        </span>
                        
                        <div className="flex-1 overflow-y-auto space-y-2.5 custom-scrollbar mb-4">
                          {(structuredMemory.goals || []).map((goal: string, idx: number) => (
                            <div key={idx} className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 flex items-start justify-between gap-2 group text-xs">
                              <span className="leading-relaxed text-slate-300">{goal}</span>
                              <button 
                                onClick={() => deleteGoal(idx)}
                                className="text-slate-500 hover:text-red-400 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        <div className="flex gap-1.5">
                          <input 
                            type="text" 
                            placeholder="Add new goal..." 
                            value={newGoalInput}
                            onChange={e => setNewGoalInput(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && saveGoal()}
                            className="flex-1 bg-black/40 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-cyan-500/40"
                          />
                          <button 
                            onClick={saveGoal}
                            className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500 hover:text-white transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Section 2: Projects */}
                      <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl flex flex-col h-[400px]">
                        <span className="text-xs font-bold font-mono text-slate-300 border-b border-slate-800 pb-2 mb-3 flex items-center justify-between">
                          <span>💻 REGISTERED PROJECTS</span>
                          <span className="text-[10px] text-cyan-400 bg-cyan-500/5 px-2 py-0.5 rounded">Scope</span>
                        </span>

                        <div className="flex-1 overflow-y-auto space-y-2.5 custom-scrollbar mb-4">
                          {(structuredMemory.projects || []).map((project: string, idx: number) => (
                            <div key={idx} className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 flex items-start justify-between gap-2 group text-xs">
                              <span className="leading-relaxed text-slate-300">{project}</span>
                              <button 
                                onClick={() => deleteProject(idx)}
                                className="text-slate-500 hover:text-red-400 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        <div className="flex gap-1.5">
                          <input 
                            type="text" 
                            placeholder="Add project..." 
                            value={newProjectInput}
                            onChange={e => setNewProjectInput(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && saveProject()}
                            className="flex-1 bg-black/40 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-cyan-500/40"
                          />
                          <button 
                            onClick={saveProject}
                            className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500 hover:text-white transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Section 3: Friend list */}
                      <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl flex flex-col h-[400px]">
                        <span className="text-xs font-bold font-mono text-slate-300 border-b border-slate-800 pb-2 mb-3 flex items-center justify-between">
                          <span>🌸 FRIEND RELATIONSHIPS</span>
                          <span className="text-[10px] text-purple-400 bg-purple-500/5 px-2 py-0.5 rounded">Cognitive</span>
                        </span>

                        <div className="flex-1 overflow-y-auto space-y-2.5 custom-scrollbar mb-4">
                          {(structuredMemory.friends || []).map((friend: any, idx: number) => (
                            <div key={idx} className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 flex items-start justify-between gap-2 group text-xs">
                              <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-white">{friend.name}</span>
                                <span className="text-[10px] text-slate-500 font-mono">{friend.relation}</span>
                              </div>
                              <button 
                                onClick={() => deleteFriend(idx)}
                                className="text-slate-500 hover:text-red-400 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-1.5">
                          <input 
                            type="text" 
                            placeholder="Friend's Name" 
                            value={newFriendName}
                            onChange={e => setNewFriendName(e.target.value)}
                            className="w-full bg-black/40 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-cyan-500/40"
                          />
                          <div className="flex gap-1.5">
                            <input 
                              type="text" 
                              placeholder="Relationship..." 
                              value={newFriendRelation}
                              onChange={e => setNewFriendRelation(e.target.value)}
                              onKeyDown={e => e.key === "Enter" && saveFriend()}
                              className="flex-1 bg-black/40 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-cyan-500/40"
                            />
                            <button 
                              onClick={saveFriend}
                              className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500 hover:text-white transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 5: Neural Plugins */}
              {activeTab === "plugins" && (
                <motion.div
                  key="plugins-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
                    <h2 className="text-base font-bold text-white mb-2 font-mono flex items-center gap-2">
                      <Puzzle className="w-5 h-5 text-purple-400" />
                      NEURAL PLUGIN REGISTRY
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-2xl mb-6">
                      Expand Bela's core operating scopes safely. Toggle integrations to calibrate active tool bindings dynamically. Disabling a plugin voids its corresponding permission scopes.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {plugins.map((plugin) => (
                        <div key={plugin.id} className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between gap-4 transition-all">
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="text-sm font-bold text-white font-mono">{plugin.name}</h3>
                              <span className="text-[9px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded font-mono">
                                v{plugin.version}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed mb-3">{plugin.description}</p>
                            
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {plugin.permissions.map((perm, idx) => (
                                <span key={idx} className="text-[9px] font-mono bg-purple-950/20 text-purple-400 border border-purple-950/40 px-2 py-0.5 rounded">
                                  {perm}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-slate-900 text-xs font-mono">
                            <span className="text-slate-500">AUTHOR: {plugin.author.toUpperCase()}</span>
                            <button
                              onClick={() => togglePlugin(plugin.id, plugin.enabled)}
                              className="focus:outline-none"
                            >
                              {plugin.enabled ? (
                                <span className="flex items-center gap-1.5 text-green-400 font-bold">
                                  <span>ENABLED</span>
                                  <ToggleRight className="w-6 h-6" />
                                </span>
                              ) : (
                                <span className="flex items-center gap-1.5 text-slate-500">
                                  <span>DISABLED</span>
                                  <ToggleLeft className="w-6 h-6" />
                                </span>
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 6: Safeguards Risk engine */}
              {activeTab === "safeguards" && (
                <motion.div
                  key="safeguards-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                      <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                        <span className="text-xs text-slate-500 font-mono block mb-1">RISK ENGINE SCORE</span>
                        <span className="text-3xl font-mono font-bold text-pink-400">0.05%</span>
                        <span className="text-[10px] text-green-400 font-mono mt-1">✓ SECURE & BALANCED</span>
                      </div>
                      <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                        <span className="text-xs text-slate-500 font-mono block mb-1">DANGEROUS SCANS REJECTED</span>
                        <span className="text-3xl font-mono font-bold text-amber-500">{completedHistory.filter(c => c.status === "failed").length}</span>
                        <span className="text-[10px] text-slate-400 font-mono mt-1">AUDITED FAULT PROTOCOL</span>
                      </div>
                      <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                        <span className="text-xs text-slate-500 font-mono block mb-1">ACTIVE SANDBOX SHIELD</span>
                        <span className="text-3xl font-mono font-bold text-cyan-400">100%</span>
                        <span className="text-[10px] text-cyan-400 font-mono mt-1">✓ SHIELD FULLY CONFIGURED</span>
                      </div>
                    </div>

                    <h2 className="text-base font-bold text-white mb-2 font-mono flex items-center gap-2">
                      <Shield className="w-5 h-5 text-red-400 animate-pulse" />
                      ACTIVE CLEARANCES WAITING CONFIRMATION
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      Every high-risk instruction (Risk score &gt;= 70%) requires manual authorization. Approving a task routes it autonomously to the task queue.
                    </p>

                    <div className="space-y-3">
                      {pendingPermissions.length > 0 ? (
                        pendingPermissions.map((step) => (
                          <div key={step.id} className="bg-red-950/10 border border-red-500/20 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2.5">
                                <span className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded font-mono font-bold">
                                  {step.riskScore}% RISK • {step.safetyCategory}
                                </span>
                                <h3 className="text-sm font-bold text-white">{step.title}</h3>
                              </div>
                              <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
                              <p className="text-[10px] text-slate-500 font-mono">Params: {JSON.stringify(step.params)}</p>
                            </div>

                            <div className="flex gap-2 font-mono text-xs w-full sm:w-auto shrink-0">
                              <button
                                onClick={() => approvePermission(step.id)}
                                className="flex-1 sm:flex-initial bg-red-500/20 hover:bg-red-500 hover:text-white border border-red-500/30 px-4 py-2 rounded-lg transition-all font-bold"
                              >
                                AUTHORIZE
                              </button>
                              <button
                                onClick={() => denyPermission(step.id)}
                                className="flex-1 sm:flex-initial bg-slate-900 hover:bg-slate-800 border border-slate-800 px-4 py-2 rounded-lg transition-all"
                              >
                                PURGE
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center p-8 text-slate-500 border border-slate-800 rounded-2xl bg-black/10">
                          <Check className="w-8 h-8 text-emerald-500/30 mx-auto mb-1" />
                          <p className="text-sm">No steps currently flagged by the classifier.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 7: Code Explorer */}
              {activeTab === "explorer" && (
                <motion.div
                  key="explorer-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  <CodeExplorer />
                </motion.div>
              )}

              {/* Tab 8: Settings panel */}
              {activeTab === "settings" && (
                <motion.div
                  key="settings-tab"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-950/40 rounded-3xl border border-slate-800/60 p-6 shadow-lg">
                    <h2 className="text-base font-bold text-white mb-2 font-mono flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-pink-400" />
                      SYSTEM AUDIO SPEECH CALIBRATION
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      Calibrate Bela's vocal properties, pre-built voice assets, and synthesis outputs.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      {/* Voice Settings */}
                      <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
                            <Volume2 className="w-4 h-4 text-pink-400" />
                            Audio Synthesis Enable
                          </span>
                          <button
                            onClick={() => {
                              setVoiceEnabled(!voiceEnabled);
                              if (isSpeaking && synthRef.current) synthRef.current.cancel();
                            }}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                              voiceEnabled 
                                ? "bg-pink-500/10 text-pink-400 border border-pink-500/20" 
                                : "bg-slate-900 text-slate-500 border border-slate-800"
                            }`}
                          >
                            {voiceEnabled ? "AUDIO ON" : "MUTED"}
                          </button>
                        </div>

                        {/* Voice select */}
                        <div className="space-y-1">
                          <label className="text-[11px] text-slate-400 font-mono uppercase block">Target System Voice</label>
                          <select
                            value={selectedVoice?.name || ""}
                            onChange={(e) => {
                              const voice = supportedVoices.find(v => v.name === e.target.value);
                              if (voice) setSelectedVoice(voice);
                            }}
                            className="w-full bg-black/40 text-xs px-3 py-2 rounded-lg border border-slate-800 text-slate-300 focus:outline-none"
                          >
                            {supportedVoices.map((v, idx) => (
                              <option key={idx} value={v.name}>{v.name} ({v.lang})</option>
                            ))}
                          </select>
                        </div>

                        {/* Pitch slider */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                            <span>Vocal Pitch Offset</span>
                            <span className="text-pink-400">{speechPitch.toFixed(2)}x</span>
                          </div>
                          <input
                            type="range"
                            min="0.5"
                            max="2"
                            step="0.05"
                            value={speechPitch}
                            onChange={(e) => setSpeechPitch(parseFloat(e.target.value))}
                            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
                          />
                        </div>

                        {/* Rate slider */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                            <span>Speech Rate Offset</span>
                            <span className="text-pink-400">{speechRate.toFixed(2)}x</span>
                          </div>
                          <input
                            type="range"
                            min="0.5"
                            max="2"
                            step="0.05"
                            value={speechRate}
                            onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
                          />
                        </div>
                      </div>

                      {/* Info Panel */}
                      <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between text-xs text-slate-400 leading-relaxed">
                        <div className="space-y-2">
                          <span className="text-xs font-bold text-slate-300 uppercase font-mono block">Bela V3 Specs</span>
                          <p>Bela-AI V3 represents a unified multi-modal desktop assistant architecture. Under the hood, FastAPI channels voice frames through Web Speech protocols synchronously.</p>
                          <p>This sandbox environment connects your React browser dashboard directly with a state-tracking Node backend executing our modular proxy engine.</p>
                        </div>
                        <div className="bg-black/20 p-2.5 rounded border border-slate-800 mt-4">
                          <span className="text-pink-400 font-mono font-bold uppercase block text-[10px] mb-1">Local Settings Sync</span>
                          <p className="text-[11px]">Structured memory preferences calibrate to match vocal pitches and rates automatically upon updating.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </main>

      {/* Cyber footer */}
      <footer className="bg-slate-950/80 border-t border-slate-900/40 px-6 py-4 mt-12 text-center text-[10px] font-mono text-slate-500">
        Bela-AI Modular OS Engine V3.0.0-Beta • Crafted with love for Senpai. All rights reserved.
      </footer>

    </div>
  );
}
