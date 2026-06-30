/**
 * Bela-AI React TypeScript Type Declarations
 * File: src/types.ts
 */

export type BelaEmotion = 'Happy' | 'Thinking' | 'Surprised' | 'Caring';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  emotion?: BelaEmotion;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  module: 'brain' | 'voice' | 'action' | 'system' | 'security' | 'plugin';
  message: string;
}

export interface MemoryItem {
  id: string;
  fact: string;
  learnedAt: string;
}

export interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'directory';
  children?: FileNode[];
  content?: string;
}

export interface PlannerStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'blocked';
  actionType: string;
  params: any;
  riskScore: number;
  safetyCategory: 'SAFE' | 'DANGEROUS' | 'CRITICAL';
}

export interface EmittedEvent {
  id: string;
  name: string;
  payload: any;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'critical';
}

export interface PluginInfo {
  id: string;
  name: string;
  description: string;
  version: string;
  enabled: boolean;
  author: string;
  permissions: string[];
}

// V5 Autonomous OS Models
export interface Mission {
  id: string;
  title: string;
  status: 'active' | 'paused' | 'completed' | 'failed';
  duration: string;
  progress: number;
  linkedGoals: string[];
  description: string;
}

export interface GoalNode {
  id: string;
  title: string;
  type: 'long_term' | 'medium_term' | 'task';
  priority: 'high' | 'medium' | 'low';
  importance: number; // 1-10
  dependencies: string[]; // Goal IDs
  status: 'pending' | 'active' | 'completed' | 'failed';
}

export interface SchedulerTask {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  concurrencyGroup: string;
  status: 'running' | 'queued' | 'background' | 'completed';
  resourceAllocation: {
    cpu: number;
    memory: number;
    threadId: number;
  };
}

export interface RecoveryIncident {
  id: string;
  timestamp: string;
  failedTask: string;
  errorLog: string;
  attemptCount: number;
  maxRetries: number;
  currentStrategy: 'retry' | 'switch_tool' | 'debug' | 'escalated';
  status: 'resolving' | 'recovered' | 'failed';
}

export interface GlobalContextReality {
  userProfile: {
    name: string;
    role: string;
    moodPreference: string;
  };
  activeMissionId: string;
  systemState: {
    cpuLoad: number;
    memoryLoad: number;
    onlineStatus: string;
    safetyLevel: string;
  };
}

export interface DiscoveredTool {
  id: string;
  name: string;
  signature: string;
  purpose: string;
  learnedStatus: 'analyzing' | 'learning' | 'ready_automated';
  successRate: number;
}

// V6 Multi-Agent Swarm Cluster
export interface SwarmAgent {
  id: string;
  name: string;
  role: string;
  status: 'idle' | 'thinking' | 'executing' | 'optimizing' | 'offline';
  currentTask?: string;
  confidence: number; // 0-100
  lastAction?: string;
  avatarIcon: string;
}

// V7 Knowledge Graph Memory Node & Edge
export interface MemoryGraphNode {
  id: string;
  label: string;
  type: 'person' | 'goal' | 'task' | 'decision' | 'outcome';
  importance: number; // 1-10
  timestamp: string;
  strength?: number; // V7 memory node weight (0-100) that decays/strengthens
  lastAccessed?: string; // V7 access timestamp
}

export interface MemoryGraphEdge {
  id: string;
  source: string;
  target: string;
  relationship: 'depends_on' | 'caused_by' | 'improves' | 'failed_by' | 'associates_with' | 'contradicts';
}

// V7 Belief System
export interface BrainBelief {
  id: string;
  premise: string;
  confidence: number; // 0-100
  source: string; // e.g. 'user_observation', 'swarm_consensus', 'self_analysis'
  status: 'active' | 'questioned' | 'refuted';
}

// V7 Self-Driven Initiative Engine
export interface InitiativeTask {
  id: string;
  title: string;
  category: 'system_optimization' | 'memory_cleanup' | 'security_audit' | 'knowledge_enrichment' | 'plugin_calibration';
  status: 'pending' | 'running' | 'completed' | 'failed';
  initiatedBy: string; // which agent (e.g., 'survival_agent', 'innovator_agent')
  timestamp: string;
  output: string;
}

// V7 Opportunity Detector
export interface SystemOpportunity {
  id: string;
  source: string; // 'unused_idle_time' | 'redundant_memory' | 'api_bottleneck' | 'security_gap'
  description: string;
  potentialImpact: 'high' | 'medium' | 'low';
  remedyAction: string;
  status: 'detected' | 'acted_upon' | 'dismissed';
}

// V7 Dynamic Strategy Evolution Tracker
export interface EvolutionStrategy {
  id: string;
  strategyName: string;
  targetPipeline: string; // e.g. 'Task Queue Scheduler', 'Cognitive Scorer'
  modificationRule: string; // mutation rule
  safetySandboxState: 'quarantined' | 'verified_safe';
  performanceDelta: string; // e.g. '+14.5% processing velocity'
  timestamp: string;
}

// V7 Heartbeat Cognitive Loop State
export interface HeartbeatState {
  isActive: boolean;
  pulseIntervalMs: number;
  totalCycles: number;
  activePhase: 'PERCEIVE' | 'INTERPRET_CONTEXT' | 'THINK' | 'PLAN' | 'CHECK_SAFETY' | 'EXECUTING' | 'LEARNING' | 'UPDATE_MEMORY' | 'IDLE';
  lastPulseTimestamp: string;
  killSwitchEngaged: boolean;
  manualOverrideActive: boolean;
}

// V6 Self-Learning Engine Logs & Actions
export interface LearningOptimization {
  id: string;
  metric: string;
  beforeValue: string;
  afterValue: string;
  confidenceBoost: number; // percent
  strategyApplied: string;
  timestamp: string;
}

