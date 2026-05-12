import React from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Cpu,
  BrainCircuit,
  HardDrive,
  Terminal,
  Activity,
  Network,
} from "lucide-react";

export default function AgentsPage() {
  const agents = [
    {
      name: "Monitoring Agent",
      status: "Listening",
      load: "12%",
      color: "text-accent",
      icon: Activity,
      desc: "Real-time log stream analysis and anomaly detection.",
    },
    {
      name: "Root Cause Agent",
      status: "Idle",
      load: "0%",
      color: "text-primary",
      icon: BrainCircuit,
      desc: "Multi-event correlation and structural failure identification.",
    },
    {
      name: "Fix Recommendation Agent",
      status: "Fixing",
      load: "45%",
      color: "text-purple-500",
      icon: Cpu,
      desc: "Generates recovery commands and infra-as-code corrections.",
    },
    {
      name: "Learning Agent",
      status: "Indexing",
      load: "82%",
      color: "text-green-500",
      icon: Network,
      desc: "Manages semantic vector store and RAG retrieval systems.",
    },
  ];

  return (
    <div className="flex min-h-screen bg-transparent">
      <AppSidebar />
      <SidebarInset className="bg-transparent">
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/30 bg-background/20 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            <h1 className="font-headline text-xl font-semibold">
              AI Agent Console
            </h1>
          </div>
          <Badge
            variant="outline"
            className="border-accent/30 text-accent bg-accent/5"
          >
            4 Agents Synchronized
          </Badge>
        </header>

        <main className="p-6 space-y-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {agents.map((agent) => (
              <Card
                key={agent.name}
                className="glass-card relative overflow-hidden group"
              >
                <div
                  className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity`}
                >
                  <agent.icon className="h-24 w-24" />
                </div>
                <CardHeader>
                  <div
                    className={`h-10 w-10 rounded-xl bg-muted/50 flex items-center justify-center mb-2`}
                  >
                    <agent.icon className={`h-6 w-6 ${agent.color}`} />
                  </div>
                  <CardTitle className="text-lg">{agent.name}</CardTitle>
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-1.5 w-1.5 rounded-full ${agent.status === "Idle" ? "bg-muted-foreground" : "bg-accent animate-pulse"}`}
                    />
                    <span className="text-xs text-muted-foreground uppercase font-bold tracking-widest">
                      {agent.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {agent.desc}
                  </p>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-muted-foreground uppercase">
                      <span>Neural Load</span>
                      <span>{agent.load}</span>
                    </div>
                    <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-primary transition-all duration-1000`}
                        style={{ width: agent.load }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="glass-card border-white/5">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Agent Communication Stream</CardTitle>
                <CardDescription>
                  Internal coordination bus (Agent-to-Agent)
                </CardDescription>
              </div>
              <Terminal className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="bg-black/40 rounded-lg p-6 font-code text-sm space-y-3">
              <div className="text-accent flex gap-2">
                <span className="opacity-50">[MONITOR]</span> Detected anomalous
                pattern in API Gateway latency spikes...
              </div>
              <div className="text-primary flex gap-2">
                <span className="opacity-50">[ROOT_CAUSE]</span> Correlation
                confirmed with DB connection timeouts. Analyzing traces...
              </div>
              <div className="text-purple-500 flex gap-2">
                <span className="opacity-50">[FIX_AGENT]</span> Evaluating
                recovery path: Scaled replica set in us-east-1 to 5.
              </div>
              <div className="text-green-500 flex gap-2">
                <span className="opacity-50">[LEARNING]</span> Similar pattern
                found in INC-2023-442. Retrieval complete.
              </div>
              <div className="text-accent flex gap-2 animate-pulse">
                <span className="opacity-50">[MONITOR]</span> System
                stabilizing. Latency returning to baseline...
              </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </div>
  );
}
