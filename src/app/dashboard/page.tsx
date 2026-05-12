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
    <div className="flex min-h-svh w-full bg-transparent overflow-hidden">
      <AppSidebar />
      <SidebarInset className="bg-transparent flex flex-row w-full overflow-hidden">
        {/* Main Content Scroll Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/30 bg-background/30 backdrop-blur-md">
            <h1 className="font-headline text-xl font-semibold">
              Command Center
            </h1>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                Last sync: Just now
              </div>
              <ThemeToggle />
              <Badge
                variant="outline"
                className="border-accent/30 bg-accent/10 text-accent"
              >
                Live Feed Active
              </Badge>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
            {/* Metrics Overview */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Health Score
                  </CardTitle>
                  <Activity className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {systemMetrics.healthScore}%
                  </div>
                  <p className="text-xs text-muted-foreground">
                    +2.1% from last hour
                  </p>
                  <div className="mt-4 h-1.5 w-full bg-muted/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent cyber-glow-accent transition-all duration-500"
                      style={{ width: `${systemMetrics.healthScore}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    AI Confidence
                  </CardTitle>
                  <ShieldAlert className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {systemMetrics.aiConfidenceScore}%
                  </div>
                  <p className="text-xs text-muted-foreground">
                    98% decision accuracy
                  </p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Incidents Resolved
                  </CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {systemMetrics.totalResolved}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Auto-recovered 82%
                  </p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Cloud Cost
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {systemMetrics.cloudCost}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Optimized -$240 today
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 lg:grid-cols-7">
              {/* Real-time Anomaly Graph */}
              <Card className="lg:col-span-4 glass-card">
                <CardHeader>
                  <CardTitle>Infrastructure Load & Anomalies</CardTitle>
                  <CardDescription>
                    Real-time system load vs detected anomalies
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-[350px]">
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
                    <AreaChart data={chartData}>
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
                        stroke="hsl(var(--border) / 0.3)"
                      />
                      <XAxis
                        dataKey="time"
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="load"
                        stroke="hsl(var(--primary))"
                        fillOpacity={1}
                        fill="url(#colorLoad)"
                      />
                      <Area
                        type="monotone"
                        dataKey="anomalies"
                        stroke="hsl(var(--accent))"
                        fill="none"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Active Incidents */}
              <Card className="lg:col-span-3 glass-card">
                <CardHeader>
                  <CardTitle>Critical Incidents</CardTitle>
                  <CardDescription>
                    Currently active high-severity events
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {activeIncidents.map((incident) => (
                    <div
                      key={incident.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-background/10 border border-white/5 group hover:bg-background/20 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-1 h-2 w-2 rounded-full animate-pulse-glow ${
                            incident.severity === "CRITICAL"
                              ? "bg-destructive"
                              : "bg-orange-500"
                          }`}
                        />
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">
                            {incident.title}
                          </span>
                          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                            {incident.id} • {incident.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className="text-[10px] py-0 bg-background/50"
                        >
                          {incident.status}
                        </Badge>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 lg:grid-cols-7 pb-6">
              {/* Agent Activity Feed */}
              <Card className="lg:col-span-3 glass-card">
                <CardHeader>
                  <CardTitle>AI Agent Console</CardTitle>
                  <CardDescription>
                    Live multi-agent coordination stream
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {agentActivities.map((activity, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== agentActivities.length - 1 && (
                        <div className="absolute left-[11px] top-6 w-[1px] h-[calc(100%-8px)] bg-border/50" />
                      )}
                      <div
                        className={`h-6 w-6 rounded-full flex items-center justify-center z-10 ${
                          activity.status === "in-progress"
                            ? "bg-primary/20 animate-pulse"
                            : "bg-muted/50"
                        }`}
                      >
                        <Bot
                          className={`h-3 w-3 ${activity.status === "in-progress" ? "text-primary" : "text-muted-foreground"}`}
                        />
                      </div>
                      <div className="flex flex-col gap-1 pb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-primary uppercase tracking-tighter">
                            {activity.agent}
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            {activity.time}
                          </span>
                        </div>
                        <span className="text-sm text-foreground/80 leading-relaxed">
                          {activity.action}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="lg:col-span-4 glass-card flex flex-col justify-center items-center p-8 bg-gradient-to-br from-card/40 to-primary/5">
                <Zap className="h-12 w-12 text-primary mb-4 cyber-glow" />
                <h3 className="text-xl font-headline font-bold mb-2">
                  Auto-Pilot Mode
                </h3>
                <p className="text-center text-muted-foreground text-sm max-w-sm mb-6">
                  OpsPilot AI is currently managing 82% of infrastructure events
                  autonomously. Manual intervention is only required for
                  high-risk policy changes.
                </p>
                <Badge className="bg-primary/20 text-primary border-primary/20 px-4 py-1">
                  SYSTEM OPERATIONAL
                </Badge>
              </Card>
            </div>
          </main>
        </div>

        {/* Right Sidebar CLI Chatbot - Visible on lg screens and up */}
        <aside className="w-80 border-l border-border/30 hidden lg:block h-screen shrink-0 overflow-hidden">
          <CLIChatbot />
        </aside>
      </SidebarInset>
    </div>
  );
}
