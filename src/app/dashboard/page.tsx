"use client";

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
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { CLIChatbot } from "@/components/chat/cli-chatbot";
import {
  Activity,
  TrendingUp,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ShieldAlert,
  Zap,
  Bot,
} from "lucide-react";
import {
  systemMetrics,
  activeIncidents,
  agentActivities,
  chartData,
} from "@/lib/mock-data";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";

export default function DashboardPage() {
  return (
    <div className="flex min-h-svh w-full bg-transparent overflow-hidden selection:bg-primary/20">
      <AppSidebar />
      <SidebarInset className="bg-transparent flex flex-row w-full overflow-hidden">
        {/* Main Content Scroll Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          <header className="flex h-20 shrink-0 items-center justify-between gap-4 px-8 border-b border-white/5 bg-background/20 backdrop-blur-xl z-10">
            <div className="flex flex-col">
              <h1 className="font-headline text-2xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
                Command Center
              </h1>
              <p className="text-[10px] text-muted-foreground font-code uppercase tracking-[0.2em]">
                System Status: <span className="text-accent">Optimal</span>
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-3 py-1.5 px-3 rounded-full bg-white/5 border border-white/5 text-[11px] text-muted-foreground font-medium">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                Live Network Sync
              </div>
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <Badge
                  variant="outline"
                  className="hidden sm:flex border-primary/20 bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-wider"
                >
                  v1.2.0-STABLE
                </Badge>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar">
            {/* Metrics Overview */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="glass-card group hover:border-accent/30 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                    Health Score
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Activity className="h-4 w-4 text-accent" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold tracking-tighter">
                    {systemMetrics.healthScore}%
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-green-500" />
                    <span className="text-[10px] text-green-500 font-medium">+2.1% (1h)</span>
                  </div>
                  <div className="mt-6 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent cyber-glow-accent transition-all duration-1000 ease-out"
                      style={{ width: `${systemMetrics.healthScore}%` }}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card group hover:border-primary/30 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                    AI Confidence
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <ShieldAlert className="h-4 w-4 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold tracking-tighter">
                    {systemMetrics.aiConfidenceScore}%
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1 font-medium">
                    98.4% model accuracy
                  </p>
                  <div className="mt-6 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary cyber-glow transition-all duration-1000 ease-out"
                      style={{ width: `${systemMetrics.aiConfidenceScore}%` }}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card group hover:border-green-500/30 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                    Resolved
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-green-500/10 group-hover:bg-green-500/20 transition-colors">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold tracking-tighter">
                    {systemMetrics.totalResolved}
                  </div>
                  <p className="text-[10px] text-green-500 mt-1 font-medium">
                    82% auto-recovered
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card group hover:border-white/20 transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                    Cloud Cost
                  </CardTitle>
                  <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                    <Zap className="h-4 w-4 text-foreground/70" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold tracking-tighter">
                    {systemMetrics.cloudCost}
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1 font-medium">
                    Optimized -$240/day
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-7">
              {/* Real-time Anomaly Graph */}
              <Card className="lg:col-span-4 glass-card border-none bg-black/20 overflow-hidden">
                <CardHeader className="px-6 pt-6">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    Infrastructure Load & Anomalies
                  </CardTitle>
                  <CardDescription className="text-[10px] uppercase tracking-wider font-code">
                    Real-time telemetry analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-[320px] px-2 pb-2">
                  <ChartContainer
                    config={{
                      load: {
                        label: "System Load",
                        color: "hsl(var(--primary))",
                      },
                      anomalies: {
                        label: "Anomalies",
                        color: "hsl(var(--accent))",
                      },
                    }}
                  >
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient
                          id="colorLoad"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="hsl(var(--primary))"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="hsl(var(--primary))"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="hsl(var(--border) / 0.1)"
                      />
                      <XAxis
                        dataKey="time"
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v) => v.split(":")[0] + "h"}
                      />
                      <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="load"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorLoad)"
                        isAnimationActive={false}
                      />
                      <Area
                        type="monotone"
                        dataKey="anomalies"
                        stroke="hsl(var(--accent))"
                        fill="none"
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Active Incidents */}
              <Card className="lg:col-span-3 glass-card border-none bg-black/20">
                <CardHeader className="px-6 pt-6">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-destructive" />
                    Critical Incidents
                  </CardTitle>
                  <CardDescription className="text-[10px] uppercase tracking-wider font-code">
                    Active high-priority alerts
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-6 pb-6 space-y-3">
                  {activeIncidents.map((incident) => (
                    <div
                      key={incident.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5 group hover:bg-white/[0.08] transition-all cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`mt-1.5 h-2 w-2 rounded-full shadow-[0_0_8px] ${
                            incident.severity === "CRITICAL"
                              ? "bg-destructive shadow-destructive/50 animate-pulse"
                              : "bg-orange-500 shadow-orange-500/50"
                          }`}
                        />
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold group-hover:text-primary transition-colors">
                            {incident.title}
                          </span>
                          <span className="text-[9px] text-muted-foreground font-code uppercase tracking-wider mt-0.5">
                            {incident.id} • {incident.category}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground hover:text-primary mt-2">
                    View All Incident Logs
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-7 pb-8">
              {/* Agent Activity Feed */}
              <Card className="lg:col-span-3 glass-card border-none bg-black/20">
                <CardHeader className="px-6 pt-6">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <Bot className="h-4 w-4 text-primary" />
                    Agent Console
                  </CardTitle>
                  <CardDescription className="text-[10px] uppercase tracking-wider font-code">
                    Multi-agent coordination stream
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-6 pb-6 space-y-6">
                  {agentActivities.map((activity, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== agentActivities.length - 1 && (
                        <div className="absolute left-[11px] top-6 w-[1px] h-[calc(100%-12px)] bg-white/5" />
                      )}
                      <div
                        className={`h-6 w-6 rounded-full flex items-center justify-center z-10 border border-white/5 ${
                          activity.status === "in-progress"
                            ? "bg-primary/10 animate-pulse border-primary/20"
                            : "bg-white/5"
                        }`}
                      >
                        <Bot
                          className={`h-3 w-3 ${activity.status === "in-progress" ? "text-primary" : "text-muted-foreground"}`}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 pb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                            {activity.agent}
                          </span>
                          <span className="text-[9px] text-muted-foreground font-code opacity-50">
                            {activity.time}
                          </span>
                        </div>
                        <span className="text-xs text-foreground/80 leading-relaxed font-medium">
                          {activity.action}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="lg:col-span-4 glass-card border-none bg-gradient-to-br from-primary/10 via-accent/5 to-transparent relative overflow-hidden group">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
                <div className="relative z-10 flex flex-col justify-center items-center p-12 text-center h-full">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-150 animate-pulse" />
                    <Zap className="h-14 w-14 text-primary relative z-10 drop-shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                  </div>
                  <h3 className="text-2xl font-headline font-bold mb-3 tracking-tight">
                    Autonomous Intelligence Active
                  </h3>
                  <p className="text-muted-foreground text-xs max-w-sm mb-8 leading-relaxed font-medium">
                    OpsPilot AI is currently managing <span className="text-foreground font-bold">82%</span> of infrastructure events autonomously. 
                    No manual resolution steps are pending for the current cycle.
                  </p>
                  <div className="flex items-center gap-2 py-2 px-5 rounded-full bg-black/40 border border-white/10 text-[10px] font-bold tracking-widest text-primary uppercase">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
                    System Core: Operational
                  </div>
                </div>
              </Card>
            </div>
          </main>
        </div>

        {/* Right Sidebar CLI Chatbot - Visible on lg screens and up */}
        <aside className="w-[320px] border-l border-white/5 hidden lg:block h-screen shrink-0 overflow-hidden relative z-20">
          <CLIChatbot />
        </aside>
      </SidebarInset>
    </div>
  );
}
