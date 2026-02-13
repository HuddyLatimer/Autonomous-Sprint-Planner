"use client";

import { useState, useTransition } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Terminal, Cpu, AlertCircle, CheckCircle2, Globe, Send } from "lucide-react";
import { PreviewCard } from "@/components/PreviewCard";
import { planIssueAction, executeIssueAction } from "./actions";
import { GeneratedIssue } from "@/lib/openai";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [repoInfo, setRepoInfo] = useState({ owner: "", repo: "" });
  const [thoughts, setThoughts] = useState<string[]>([]);
  const [isPlanning, setIsPlanning] = useState(false);
  const [generatedIssue, setGeneratedIssue] = useState<GeneratedIssue | null>(null);
  const [errorLog, setErrorLog] = useState<string[]>([]);
  const [isExecuting, startExecution] = useTransition();
  const [successUrl, setSuccessUrl] = useState<string | null>(null);

  const addThought = (thought: string) => {
    setThoughts((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${thought}`]);
  };

  const addError = (error: string) => {
    setErrorLog((prev) => [`[ERROR] ${error}`, ...prev]);
  };

  const handlePlan = async () => {
    if (!prompt.trim()) {
      addError("Input buffer empty. Please provide a task.");
      return;
    }
    if (!repoInfo.owner || !repoInfo.repo) {
      addError("Repository destination required (owner/repo).");
      return;
    }

    setIsPlanning(true);
    setThoughts([]);
    setGeneratedIssue(null);
    setSuccessUrl(null);

    addThought("Initializing Reasoning Loop...");
    addThought("Analyzing system state and environment variables...");

    // Simulate thinking steps for visual effect
    const simThoughts = [
      "Deconstructing user intent...",
      "Identifying core entities and dependencies...",
      "Mapping task to repository architecture...",
      "Evaluating priority against existing backlog density (simulation)...",
      "Formatting structured output for GitHub API..."
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < simThoughts.length) {
        addThought(simThoughts[i]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 800);

    const result = await planIssueAction(prompt);

    clearInterval(interval);
    setIsPlanning(false);

    if (result.success && result.issue) {
      addThought("Reasoning complete. Payload ready for review.");
      setGeneratedIssue(result.issue);
    } else {
      addError(result.error || "System failure during reasoning.");
    }
  };

  const handleExecute = async () => {
    if (!generatedIssue) return;

    startExecution(async () => {
      addThought(`Opening connection to GitHub: ${repoInfo.owner}/${repoInfo.repo}`);
      const result = await executeIssueAction(generatedIssue, repoInfo);

      if (result.success && result.url) {
        addThought(`SUCCESS: Issue deployed to ${result.url}`);
        setSuccessUrl(result.url);
      } else {
        addError(result.error || "Execution failed. Check Octokit logs.");
      }
    });
  };

  return (
    <main className="min-h-screen bg-black text-zinc-300 font-mono p-6 lg:p-12 selection:bg-zinc-800 selection:text-white">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-900 pb-8">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tighter flex items-center gap-3">
              <Cpu className="w-8 h-8 text-white animate-pulse" />
              Autonomous Sprint Planner
            </h1>
            <p className="text-zinc-500 mt-2">v1.2.0-alpha // Neural Issue Synthesis</p>
          </div>
          <div className="flex items-center gap-4 bg-zinc-950 p-3 rounded-lg border border-zinc-900">
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-600 uppercase">Target Repository</span>
              <div className="flex gap-2 mt-1">
                <input
                  placeholder="owner"
                  className="bg-transparent border-none outline-none text-zinc-300 text-sm w-24 placeholder:text-zinc-700"
                  value={repoInfo.owner}
                  onChange={(e) => setRepoInfo({ ...repoInfo, owner: e.target.value })}
                />
                <span className="text-zinc-800">/</span>
                <input
                  placeholder="repo"
                  className="bg-transparent border-none outline-none text-zinc-300 text-sm w-24 placeholder:text-zinc-700"
                  value={repoInfo.repo}
                  onChange={(e) => setRepoInfo({ ...repoInfo, repo: e.target.value })}
                />
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Input & Thoughts */}
          <div className="lg:col-span-7 space-y-6">
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-zinc-500 text-xs">
                <Terminal className="w-4 h-4" />
                <span>ROOT@PLANNER:~/INPUT_BUFFER</span>
              </div>
              <div className="relative group">
                <Textarea
                  placeholder="Describe the task (e.g., 'Implement user authentication with Clerk, high priority, assign to larry')"
                  className="h-64 bg-zinc-950 border-zinc-800 focus:border-zinc-500 text-zinc-100 text-lg resize-none p-6 transition-all shadow-[0_0_15px_-5px_rgba(0,0,0,0.5)]"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <Button
                  onClick={handlePlan}
                  disabled={isPlanning}
                  className="absolute bottom-4 right-4 bg-zinc-100 text-zinc-950 hover:bg-white px-6 font-bold"
                >
                  {isPlanning ? "ANALYZING..." : "INITIALIZE PLAN"}
                  {!isPlanning && <Send className="w-4 h-4 ml-2" />}
                </Button>
              </div>
            </section>

            {/* Thinking Stream */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-zinc-500 text-xs">
                <Globe className="w-4 h-4" />
                <span>AGENT_LOGS_STREAM</span>
              </div>
              <Card className="bg-zinc-950 border-zinc-900 h-64 overflow-hidden">
                <ScrollArea className="h-full p-4">
                  <div className="space-y-2">
                    {thoughts.length === 0 && (
                      <div className="text-zinc-700 italic">Waiting for input...</div>
                    )}
                    {thoughts.map((thought, idx) => (
                      <div key={idx} className="flex gap-3 text-sm animate-in fade-in slide-in-from-left-2 duration-300">
                        <span className="text-zinc-600 shrink-0 select-none">[{idx}]</span>
                        <span className={idx === thoughts.length - 1 ? "text-white" : "text-zinc-400"}>
                          {thought}
                        </span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </Card>
            </section>
          </div>

          {/* Right Column: Preview & System Logs */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              {generatedIssue ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <PreviewCard
                    issue={generatedIssue}
                    onConfirm={handleExecute}
                    isPending={isExecuting}
                  />
                </motion.div>
              ) : (
                <Card className="bg-zinc-950 border-zinc-900 border-dashed h-96 flex flex-col items-center justify-center text-zinc-700">
                  <Cpu className="w-12 h-12 mb-4 opacity-10" />
                  <p className="text-sm">NEURAL_NET_IDLE</p>
                </Card>
              )}
            </AnimatePresence>

            {/* Success State */}
            {successUrl && (
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3 text-green-500 text-sm">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <div className="flex-1">
                  Issue successfully created! {" "}
                  <a href={successUrl} target="_blank" className="underline font-bold hover:text-green-400 transition-colors">
                    View on GitHub
                  </a>
                </div>
              </div>
            )}

            {/* Error Log */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-red-900 text-xs font-bold uppercase tracking-widest">
                <AlertCircle className="w-4 h-4" />
                <span>System Fault Log</span>
              </div>
              <ScrollArea className="h-32 bg-red-950/20 rounded-lg border border-red-900/30 p-3">
                <div className="space-y-1">
                  {errorLog.length === 0 && <span className="text-zinc-800 italic">No faults detected.</span>}
                  {errorLog.map((err, idx) => (
                    <div key={idx} className="text-[10px] text-red-500 font-mono">
                      {err}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
