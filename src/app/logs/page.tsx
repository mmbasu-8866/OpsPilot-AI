"use client";

import React, { useState, useEffect, useRef } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Terminal,
  Search,
  Trash2,
  Play,
  Square,
  Download,
  Filter,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { sampleLogs } from "@/lib/mock-data";

export default function LogsPage() {
  const [logs, setLogs] = useState(sampleLogs);
  const [isStreaming, setIsStreaming] = useState(true);
  const [filter, setFilter] = useState("");
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      const services = [
        "api-gateway",
        "auth-service",
        "worker-pool",
        "db-proxy",
        "metrics-collector",
      ];
      const levels = ["INFO", "INFO", "INFO", "WARN", "ERROR"];
      const messages = [
        "Received health check request from LB",
        "Cache hit for user session: us_9821",
        "Worker thread #4 processing task: clean_orphans",
        "Latency spike detected in upstream service",
        "Database connection pool near capacity (85%)",
        "User successfully logged in: dev_admin",
        "Configuration reloaded successfully",
      ];

      const newLog = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        level: levels[Math.floor(Math.random() * levels.length)],
        service: services[Math.floor(Math.random() * services.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
      };

      setLogs((prev) => [...prev.slice(-99), newLog]);
    }, 2000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const filteredLogs = logs.filter(
    (log) =>
      log.message.toLowerCase().includes(filter.toLowerCase()) ||
      log.service.toLowerCase().includes(filter.toLowerCase()) ||
      log.level.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <SidebarInset className="bg-background flex flex-col h-screen">
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-primary" />
            <h1 className="font-headline text-xl font-semibold">
              Live Logs Viewer
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsStreaming(!isStreaming)}
              className={
                isStreaming ? "border-primary/50 text-primary bg-primary/5" : ""
              }
            >
              {isStreaming ? (
                <>
                  <Square className="mr-2 h-4 w-4" /> Stop Stream
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" /> Start Stream
                </>
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setLogs([])}>
              <Trash2 className="mr-2 h-4 w-4" /> Clear
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
          </div>
        </header>

        <div className="p-4 border-b border-border/50 bg-muted/20 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search logs by message, service or level..."
              className="pl-9 bg-background border-white/5 focus:border-primary/50 transition-all"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        <main className="flex-1 overflow-auto bg-[#0a0a0c] p-4 font-code text-sm selection:bg-primary/30">
          <div className="space-y-1">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="grid grid-cols-[180px_80px_140px_1fr] gap-4 py-0.5 border-b border-white/[0.02] hover:bg-white/[0.03] transition-colors rounded px-2"
              >
                <span className="text-muted-foreground whitespace-nowrap">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
                <span
                  className={`font-bold ${
                    log.level === "ERROR"
                      ? "text-destructive"
                      : log.level === "WARN"
                        ? "text-orange-400"
                        : "text-accent"
                  }`}
                >
                  {log.level}
                </span>
                <span className="text-primary/80 font-medium italic">
                  [{log.service}]
                </span>
                <span className="text-foreground/90 break-all">
                  {log.message}
                </span>
              </div>
            ))}
            <div ref={logEndRef} />
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
