"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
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
  AlertTriangle,
  Clock,
  Terminal,
  Cpu,
  ShieldCheck,
  Zap,
  PlayCircle,
  Volume2,
  Loader2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { activeIncidents } from "@/lib/mock-data";
import { generateIncidentBriefing } from "@/ai/flows/incident-briefing-tts";
import { useToast } from "@/hooks/use-toast";

export default function IncidentAnalysisPage() {
  const { id } = useParams();
  const { toast } = useToast();
  const incident =
    activeIncidents.find((inc) => inc.id === id) || activeIncidents[0];
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isGeneratingBriefing, setIsGeneratingBriefing] = useState(false);

  const analysisSteps = [
    {
      title: "Log Ingestion",
      status: "completed",
      desc: "Analyzed 12,402 logs from cluster-prod.",
    },
    {
      title: "Anomaly Detection",
      status: "completed",
      desc: "Identified non-standard retry loops in auth-svc.",
    },
    {
      title: "Root Cause Identification",
      status: "in-progress",
      desc: "Correlating with Redis cluster latency spike.",
    },
    {
      title: "Recovery Generation",
      status: "pending",
      desc: "Preparing rollback steps for auth-svc deployment.",
    },
  ];

  const handleListenBriefing = async () => {
    if (audioUrl) return;

    setIsGeneratingBriefing(true);
    try {
      const result = await generateIncidentBriefing({
        text: `Incident ${incident.id}: ${incident.title}. Severity: ${incident.severity}. Current status is ${incident.status}. The AI has detected a cascading failure in the Redis cluster.`,
      });
      setAudioUrl(result.audioDataUri);
      toast({
        title: "Briefing Ready",
        description: "Gemini has prepared your audio briefing.",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to generate voice briefing.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingBriefing(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <SidebarInset className="bg-transparent">
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/30 bg-background/20 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div
              className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                incident.severity === "CRITICAL"
                  ? "bg-destructive/10 text-destructive"
                  : "bg-orange-500/10 text-orange-500"
              }`}
            >
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <h1 className="font-headline text-lg font-semibold">
                {incident.title}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">
                  {id}
                </span>
                <Badge
                  variant="outline"
                  className="text-[10px] py-0 h-4 border-primary/30 text-primary flex items-center gap-1"
                >
                  <Sparkles className="h-2 w-2" /> Powered by Gemini
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-primary/20 hover:bg-primary/5"
              disabled={isGeneratingBriefing}
              onClick={handleListenBriefing}
            >
              {isGeneratingBriefing ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Volume2 className="mr-2 h-4 w-4" />
              )}
              {audioUrl ? "Briefing Ready" : "Gemini Audio Brief"}
            </Button>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 cyber-glow"
            >
              Deploy Fix
            </Button>
          </div>
        </header>

        <main className="p-6 grid gap-6 lg:grid-cols-3 overflow-y-auto h-[calc(100vh-64px)]">
          <div className="lg:col-span-2 space-y-6">
            {audioUrl && (
              <Card className="glass-card border-accent/20">
                <CardHeader className="py-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Volume2 className="h-4 w-4 text-accent" /> AI Voice
                    Briefing
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-4">
                  <audio
                    controls
                    className="w-full h-10 filter invert dark:invert-0"
                  >
                    <source src={audioUrl} type="audio/wav" />
                    Your browser does not support the audio element.
                  </audio>
                </CardContent>
              </Card>
            )}

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-primary" /> AI Reasoning Pipeline
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {analysisSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-4 relative">
                    {idx !== analysisSteps.length - 1 && (
                      <div className="absolute left-[11px] top-6 w-[1px] h-[calc(100%-8px)] bg-border/50" />
                    )}
                    <div
                      className={`h-6 w-6 rounded-full flex items-center justify-center z-10 transition-all ${
                        step.status === "completed"
                          ? "bg-green-500/20 text-green-500"
                          : step.status === "in-progress"
                            ? "bg-primary/20 text-primary animate-pulse"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.status === "completed" ? (
                        <ShieldCheck className="h-3 w-3" />
                      ) : (
                        idx + 1
                      )}
                    </div>
                    <div className="flex flex-col gap-1 pb-6">
                      <span
                        className={`text-sm font-bold ${step.status === "pending" ? "text-muted-foreground" : "text-foreground"}`}
                      >
                        {step.title}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {step.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-accent" /> Root Cause
                  Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-black/40 border border-white/5 font-code text-sm">
                  <span className="text-primary font-bold">
                    ANALYSIS_RESULT:
                  </span>{" "}
                  The Redis cluster{" "}
                  <span className="text-accent">"prod-cache-01"</span> in zone
                  us-central1-a is experiencing thread starvation due to a
                  massive influx of unauthorized scan requests from an internal
                  microservice{" "}
                  <span className="text-orange-400">"auth-service:v2.1.4"</span>
                  . This is causing a cascading failure in the API gateway.
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg border border-white/5 bg-muted/20">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest block mb-1">
                      Impact
                    </span>
                    <span className="text-sm font-medium">
                      85% reduction in Auth successful responses
                    </span>
                  </div>
                  <div className="p-3 rounded-lg border border-white/5 bg-muted/20">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest block mb-1">
                      Duration
                    </span>
                    <span className="text-sm font-medium">
                      12m 42s and counting
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="glass-card border-primary/20">
              <CardHeader className="bg-primary/5">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="h-4 w-4 text-primary" /> Auto-Fix
                  Recommendation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-tighter text-primary">
                    Resolution Path
                  </span>
                  <p className="text-sm text-muted-foreground">
                    Revert "auth-service" to stable version v2.1.3 and block IP
                    range 10.12.0.44 on Redis ACL.
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-tighter text-accent">
                    Recovery Commands
                  </span>
                  <div className="p-3 rounded bg-black text-xs font-code overflow-x-auto">
                    gcloud container clusters get-credentials prod-cluster
                    <br />
                    kubectl rollout undo deployment/auth-service
                  </div>
                </div>
                <Button className="w-full bg-primary cyber-glow">
                  <PlayCircle className="mr-2 h-4 w-4" /> Execute Auto-Fix
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-xs text-muted-foreground"
                >
                  View Rollback Steps
                </Button>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">Historical Context</CardTitle>
                <CardDescription>
                  Similar incidents from vector store
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-muted/30 border border-white/5 hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-primary">
                      INC-2023-882
                    </span>
                    <Badge variant="outline" className="text-[8px] h-3">
                      94% Match
                    </Badge>
                  </div>
                  <span className="text-[10px] leading-tight text-muted-foreground line-clamp-2">
                    Cache exhaustion in us-east-1 leading to API latency spikes.
                    Resolved via cluster scaling.
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-muted/30 border border-white/5 hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-primary">
                      INC-2023-112
                    </span>
                    <Badge variant="outline" className="text-[8px] h-3">
                      72% Match
                    </Badge>
                  </div>
                  <span className="text-[10px] leading-tight text-muted-foreground line-clamp-2">
                    Auth service memory leak post-deployment of v2.1.2. Resolved
                    via rollback.
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
