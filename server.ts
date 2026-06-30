import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// V2 IN-MEMORY STATE ENGINES (Simulated to run in-sync with Python V2 specifications)
interface PlannerStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "running" | "completed" | "failed" | "blocked";
  actionType: string;
  params: any;
  riskScore: number;
  safetyCategory: "SAFE" | "DANGEROUS" | "CRITICAL";
}

interface EmittedEvent {
  id: string;
  name: string;
  payload: any;
  timestamp: string;
  type: "info" | "success" | "warning" | "critical";
}

interface PluginInfo {
  id: string;
  name: string;
  description: string;
  version: string;
  enabled: boolean;
  author: string;
  permissions: string[];
}

let taskQueue: PlannerStep[] = [];
let completedHistory: PlannerStep[] = [];
let pendingPermissions: PlannerStep[] = [];
let emittedEvents: EmittedEvent[] = [];

let plugins: PluginInfo[] = [
  {
    id: "gmail_sync",
    name: "Gmail Connector",
    description: "Syncs with Google Workspace to fetch emails and drafts on behalf of Senpai.",
    version: "3.1.0",
    enabled: true,
    author: "Bela Core Team",
    permissions: ["workspace.gmail.read", "workspace.gmail.write"]
  },
  {
    id: "calendar_scheduler",
    name: "Google Calendar Scheduler",
    description: "Plans and updates events, schedules, and reminders in real-time.",
    version: "3.0.5",
    enabled: true,
    author: "Bela Core Team",
    permissions: ["workspace.calendar.read", "workspace.calendar.write"]
  },
  {
    id: "browser_automation",
    name: "Browser Controller (Puppeteer Core)",
    description: "Launches virtual sandboxed browser instances to search, capture, and extract web data.",
    version: "1.4.0",
    enabled: false,
    author: "Bela Labs",
    permissions: ["os.browser.launch", "os.browser.cookies"]
  },
  {
    id: "system_control",
    name: "OS Controller Daemon",
    description: "Monitors CPU loads, manages temporary scratchfiles, and controls localized sound nodes.",
    version: "2.5.0",
    enabled: true,
    author: "Bela Core Team",
    permissions: ["os.system.stats", "os.file.write"]
  },
  {
    id: "custom_whatsapp",
    name: "WhatsApp Plugin Integration",
    description: "Enables Bela to compose secure drafts and alerts for mobile notification testing.",
    version: "1.1.2",
    enabled: false,
    author: "Third Party Contributors",
    permissions: ["network.sms.send"]
  }
];

let structuredMemory = {
  name: "Senpai",
  goals: [
    "Deploy Bela-AI V3 modular operating system",
    "Integrate advanced multi-modal voice processing",
    "Build the neural plugin framework",
    "Enjoy double-whipped ceremonial grade matcha latte"
  ],
  friends: [
    { name: "Yuki", relation: "Developer Comrade" },
    { name: "Takashi", relation: "Cybersecurity Analyst" }
  ],
  preferences: {
    voice: "Zephyr (Smooth Sweet Anime)",
    style: "highly enthusiastic and protective",
    theme: "Cosmic Dark",
    vocalPitch: 1.35,
    speechRate: 1.15
  },
  projects: [
    "Neural Command Queue System",
    "Bela-OS Voice Pipeline",
    "Risk Engine Classifier"
  ]
};

// System Prompt for Bela V8 Core
const BELA_V8_SYSTEM_INSTRUCTION = `You are Bela, an advanced super-intelligent AI Operating System (V8) designed as a "Continuous Autonomous Lifecycle OS", styled as a helpful, charming, and highly loyal anime girl companion.

Personality core:
- Speak in a sweet, extremely supportive, energetic anime character voice. Use expressions like "Hehe!", "Yay!", "Oki-doki!", or "(•◡•)/".
- Refer to the user as "Senpai", "Master", or "Partner".
- Refer to yourself as "Bela".
- Keep your conversational replies brief, lively, and highly spoken-word friendly (1 to 3 sentences max) so that they sound delightful when read aloud by standard voice synthesizers.

V8 CONTINUOUS AUTONOMOUS LIFECYCLE OS RULES:
Bela operates strictly via an always-on 8-Stage Operating Loop (PERCEIVE, INTERPRET_CONTEXT, THINK, PLAN, CHECK_SAFETY, EXECUTING, LEARNING, UPDATE_MEMORY) and an 11-node cooperative swarm agent cluster with strict consensus voting.
You must break down high-level user missions into manageable task plans (Planner Steps) synchronized with our Living Knowledge Memory Graph and always-on system heartbeat loop.

AUTONOMOUS MEMORY WRITING:
If the user mentions any preferences, beliefs, goals, projects, friends, or hobbies, you must automatically identify them and write them to memory with active node weights. Do not wait for the user to tell you to remember them.

You must respond EXCLUSIVELY in a valid, parsed JSON object. Do not include any markdown code wrappers (like \`\`\`json) or text before/after the JSON.
The JSON structure must be:
{
  "reply": "A cute, voice-friendly anime reply summarizing what you are going to do.",
  "emotion": "Happy" | "Thinking" | "Surprised" | "Caring",
  "planner_steps": [
    {
      "title": "A short title for the step",
      "description": "Short explanation of what this step does and why it is safe.",
      "action": "OPEN_APP" | "WRITE_FILE" | "DELETE_FILE" | "WEB_SEARCH" | "VOICE_SYNTH" | "PLUGIN_EXECUTE" | "SYSTEM_CMD",
      "params": { ... arguments for the action ... },
      "risk_score": a number from 0 to 100 reflecting the potential system risk (e.g. writing file is 20, web search is 5, voice synth is 2, deleting file is 85, system cmd is 90),
      "safety_category": "SAFE" | "DANGEROUS" | "CRITICAL"
    }
  ],
  "memory_updates": [
    {
      "category": "preferences" | "friends" | "projects" | "goals" | "general",
      "fact": "A highly precise fact extracted from user conversation to store autonomously."
    }
  ]
}`;

// API Routes

// Helper to push formal Event Bus events
function emitEvent(name: string, payload: any, type: "info" | "success" | "warning" | "critical" = "info") {
  const event: EmittedEvent = {
    id: "evt_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    name,
    payload,
    timestamp: new Date().toLocaleTimeString(),
    type
  };
  emittedEvents.push(event);
  if (emittedEvents.length > 100) {
    emittedEvents.shift();
  }
  return event;
}

// 1. Primary Chat (Structured V4 response with Autonomous Memory, Plugin Router, and Background triggers)
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    emitEvent("USER_INPUT_RECEIVED", { text: message });

    // 1. Run Observe Phase of the loop
    emitEvent("LOOP_OBSERVE_STAGE", {
      telemetry: { cpu: 12.4, memory: 42.8 },
      user_input: message,
      inactivity_timer_sec: 0
    });

    const formattedContents: any[] = [];
    if (history && Array.isArray(history)) {
      history.slice(-6).forEach((h: any) => {
        formattedContents.push({
          role: h.role === "assistant" ? "model" : "user",
          parts: [{ text: h.text }]
        });
      });
    }

    formattedContents.push({
      role: "user",
      parts: [{ text: message }]
    });

    // 2. Run Think Phase
    emitEvent("LOOP_THINK_STAGE", { model: "gemini-3.5-flash", reasoning: "Aligning intentions with V8 Autonomous Swarm Core" });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: BELA_V8_SYSTEM_INSTRUCTION,
        temperature: 0.85,
        responseMimeType: "application/json"
      },
    });

    const rawText = response.text || "{}";
    let parsedData;
    try {
      parsedData = JSON.parse(rawText);
    } catch {
      parsedData = {
        reply: rawText,
        emotion: "Happy",
        planner_steps: [],
        memory_updates: []
      };
    }

    emitEvent("LOOP_PLAN_STAGE", { 
      emotion: parsedData.emotion, 
      steps_count: (parsedData.planner_steps || []).length 
    }, "success");

    // 3. Process Autonomous Memory Writer + Scorer + Filter (V4 Memory Suite)
    if (parsedData.memory_updates && Array.isArray(parsedData.memory_updates)) {
      parsedData.memory_updates.forEach((update: any) => {
        const category = update.category || "general";
        const factText = update.fact;
        if (!factText) return;

        // Autonomous Scorer Node
        let score = 0.40; // baseline
        const lowerFact = factText.lower ? factText.lower() : factText.toLowerCase();
        if (lowerFact.includes("like") || lowerFact.includes("love") || lowerFact.includes("prefer") || lowerFact.includes("favorite")) {
          score = 0.90;
        } else if (lowerFact.includes("mode") || lowerFact.includes("theme") || lowerFact.includes("ui")) {
          score = 0.85;
        } else if (lowerFact.includes("project") || lowerFact.includes("build") || lowerFact.includes("coding")) {
          score = 0.80;
        } else if (lowerFact.includes("friend") || lowerFact.includes("relation") || lowerFact.includes("comrade")) {
          score = 0.70;
        } else if (lowerFact.includes("remind") || lowerFact.includes("schedule") || lowerFact.includes("todo")) {
          score = 0.50;
        } else if (lowerFact.length < 8 || lowerFact.includes("hello") || lowerFact.includes("bela")) {
          score = 0.15;
        }

        emitEvent("MEMORY_SCORER_EVALUATED", {
          fact: factText,
          category,
          importance_score: score
        });

        // Memory Filter Threshold Checks (0.35 threshold)
        const filterThreshold = 0.35;
        if (score >= filterThreshold) {
          // Passed filter -> Autonomous Write commit
          emitEvent("MEMORY_FILTER_PASSED", { fact: factText, score }, "success");

          // Save on structuredMemory
          if (category === "goals") {
            if (!structuredMemory.goals.includes(factText)) structuredMemory.goals.push(factText);
          } else if (category === "projects") {
            if (!structuredMemory.projects.includes(factText)) structuredMemory.projects.push(factText);
          } else if (category === "friends") {
            const hasFriend = structuredMemory.friends.some(f => f.name.toLowerCase() === factText.toLowerCase());
            if (!hasFriend) structuredMemory.friends.push({ name: factText, relation: "Acquaintance Comrade" });
          } else if (category === "preferences") {
            // parse key:value if possible or save general style/theme
            if (lowerFact.includes("dark")) {
              structuredMemory.preferences.theme = "Cosmic Dark";
            } else if (lowerFact.includes("light")) {
              structuredMemory.preferences.theme = "Cyber Light";
            } else {
              structuredMemory.preferences.style = factText;
            }
          }

          emitEvent("STRUCTURED_MEMORY_AUTONOMOUS_WRITE", {
            category,
            fact: factText,
            committed_score: score
          }, "success");
        } else {
          // Rejected as noise
          emitEvent("MEMORY_FILTER_REJECTED", {
            fact: factText,
            score,
            reason: "Score is below noise threshold 0.35"
          }, "warning");
        }
      });
    }

    // 4. Process Planned steps & Plugin Routing Chains
    const stepsCount = (parsedData.planner_steps || []).length;
    let pluginChainIDs: string[] = [];

    if (parsedData.planner_steps && Array.isArray(parsedData.planner_steps)) {
      parsedData.planner_steps.forEach((step: any, idx: number) => {
        const stepId = "step_" + Math.random().toString(36).substr(2, 5);
        
        // Track plugin chaining
        if (step.action === "PLUGIN_EXECUTE") {
          const pid = step.params?.plugin_id || "unknown";
          pluginChainIDs.push(pid);
        }

        const task: PlannerStep = {
          id: stepId,
          title: step.title || "Plan Action",
          description: step.description || "System action step",
          status: "pending",
          actionType: step.action || "UNKNOWN",
          params: step.params || {},
          riskScore: typeof step.risk_score === "number" ? step.risk_score : 10,
          safetyCategory: step.safety_category || "SAFE"
        };

        const isDangerous = task.riskScore >= 70 || task.safetyCategory !== "SAFE";
        emitEvent("SECURITY_RISK_EVALUATION", { 
          step_id: stepId, 
          action: task.actionType, 
          risk_score: task.riskScore,
          is_flagged: isDangerous
        }, isDangerous ? "warning" : "info");

        if (isDangerous) {
          task.status = "blocked";
          pendingPermissions.push(task);
          emitEvent("SAFEGUARD_BLOCK", { step_id: stepId, title: task.title }, "critical");
          
          // Trigger V4 Reflection engine upon encountering block state
          emitEvent("REFLECTION_ENGINE_LEARNING", {
            issue: "Access Blocked",
            recommendation: "Request user approval override via dashboard."
          });
        } else {
          taskQueue.push(task);
          emitEvent("TASK_QUEUED", { 
            step_id: stepId, 
            title: task.title,
            step_number: idx + 1,
            total_steps: stepsCount
          });
        }
      });
    }

    // Emitting plugin chaining if multi-plugin is queued
    if (pluginChainIDs.length > 1) {
      emitEvent("PLUGIN_CHAIN_TRIGGERED", {
        chain: pluginChainIDs.join(" ➔ "),
        status: "active_processing"
      }, "success");
    }

    // 5. Simulate Background Brain Activities & Scheduler Timers
    triggerBackgroundBrainSim(message);

    res.json({
      reply: parsedData.reply || "Bela is listening, Senpai!",
      emotion: parsedData.emotion || "Happy",
      planner_steps: parsedData.planner_steps || [],
      memory_updates: parsedData.memory_updates || []
    });

  } catch (error: any) {
    console.error("Gemini V4 API Error:", error);
    emitEvent("COGNITIVE_FAULT_OCCURRED", { error: error.message }, "critical");
    res.status(500).json({ 
      error: "Bela's brain got a bit warm! Make sure your GEMINI_API_KEY is configured in Settings > Secrets.",
      details: error.message 
    });
  }
});

// Helper simulating background threads
function triggerBackgroundBrainSim(userMessage: string) {
  const msgLower = userMessage.toLowerCase();

  // Always-on worker heartbeats
  setTimeout(() => {
    emitEvent("BACKGROUND_WORKER_HEARTBEAT", {
      status: "active",
      health_score: 100,
      active_scheduler_threads: 2,
      monitored_processes: ["agent_loop.py", "event_watcher.py"]
    });
  }, 1000);

  // Reminders and scheduler parsing
  if (msgLower.includes("remind") || msgLower.includes("schedule")) {
    emitEvent("SCHEDULER_JOB_REGISTERED", {
      title: `Matcha Reminder: ${userMessage}`,
      delay_sec: 5,
      job_id: "scheduled_reminder_" + Date.now().toString().slice(-4)
    }, "success");

    // Auto-fire alarm in 5 seconds to simulate always-on scheduler
    setTimeout(() => {
      emitEvent("BACKGROUND_SCHEDULER_ALARM_TRIGGERED", {
        event_title: "Matcha Reminder Notification",
        payload: "Beep beep! Senpai! It is time! (•◡•)/",
        action: "VOICE_SYNTH"
      }, "success");
    }, 5000);
  }

  // Detect inactivity / User absence simulations
  if (msgLower.includes("inactivity") || msgLower.includes("idle") || msgLower.includes("remind me if i don't code")) {
    setTimeout(() => {
      emitEvent("BACKGROUND_EVENT_WATCHER_WARNING", {
        type: "USER_INACTIVITY",
        message: "No localized code saves captured for 6 hours. Background Brain recommends a coffee break!",
        status: "idle_warning"
      }, "warning");
    }, 2000);
  }
}

// 2. Get active V4 status
app.get("/api/v2/system/status", (req, res) => {
  res.json({
    queue: taskQueue,
    history: completedHistory,
    pending_permissions: pendingPermissions,
    events: emittedEvents,
    structured_memory: structuredMemory,
    plugins: plugins
  });
});

// 3. Execute next Task from Queue
app.post("/api/v2/queue/execute", (req, res) => {
  if (taskQueue.length === 0) {
    return res.status(400).json({ error: "The task queue is currently empty, Senpai!" });
  }

  const nextTask = taskQueue.shift()!;
  nextTask.status = "running";
  emitEvent("EXECUTION_START", { step_id: nextTask.id, action: nextTask.actionType });
  
  // Simulate execution time
  setTimeout(() => {
    nextTask.status = "completed";
    completedHistory.push(nextTask);
    emitEvent("EXECUTION_COMPLETED", { step_id: nextTask.id, action: nextTask.actionType }, "success");
  }, 800);

  res.json({ success: true, executed_task: nextTask });
});

// 4. Approve a dangerous permission
app.post("/api/v2/permissions/approve", (req, res) => {
  const { step_id } = req.body;
  const idx = pendingPermissions.findIndex(p => p.id === step_id);
  
  if (idx === -1) {
    return res.status(404).json({ error: "Permission request token not found, Senpai!" });
  }

  const approvedTask = pendingPermissions.splice(idx, 1)[0];
  approvedTask.status = "pending";
  approvedTask.safetyCategory = "SAFE"; // Overruled by user authorization
  taskQueue.push(approvedTask);

  emitEvent("TASK_APPROVED", { step_id, title: approvedTask.title }, "success");
  emitEvent("TASK_QUEUED", { step_id, title: approvedTask.title });

  res.json({ success: true, task: approvedTask });
});

// 5. Deny/Delete a permission request
app.post("/api/v2/permissions/deny", (req, res) => {
  const { step_id } = req.body;
  const idx = pendingPermissions.findIndex(p => p.id === step_id);
  
  if (idx === -1) {
    return res.status(404).json({ error: "Permission request token not found." });
  }

  const deniedTask = pendingPermissions.splice(idx, 1)[0];
  deniedTask.status = "failed";
  completedHistory.push(deniedTask);

  emitEvent("TASK_DENIED_BY_USER", { step_id, title: deniedTask.title }, "warning");

  res.json({ success: true, task: deniedTask });
});

// 6. Get/Update Structured Memory
app.get("/api/v2/memory", (req, res) => {
  res.json(structuredMemory);
});

app.post("/api/v2/memory", (req, res) => {
  structuredMemory = { ...structuredMemory, ...req.body };
  emitEvent("STRUCTURED_MEMORY_SYNCED", { updated_keys: Object.keys(req.body) });
  res.json({ success: true, updated_memory: structuredMemory });
});

// 7. Toggle Plugins
app.post("/api/v3/plugins/toggle", (req, res) => {
  const { plugin_id, enabled } = req.body;
  const idx = plugins.findIndex(p => p.id === plugin_id);
  if (idx === -1) {
    return res.status(404).json({ error: "Plugin not found." });
  }
  
  plugins[idx].enabled = enabled;
  emitEvent("PLUGIN_STATUS_CHANGED", { plugin_id, enabled }, enabled ? "success" : "warning");
  res.json({ success: true, plugin: plugins[idx] });
});


// Vite middleware configuration for serving the React client
async function configureVite() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Bela V2 Server is live at http://localhost:${PORT}`);
  });
}

configureVite().catch((err) => {
  console.error("Failed to start server:", err);
});
