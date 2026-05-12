"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, Send, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { opsAgentChat } from "@/ai/flows/ops-agent-chat";

interface LogEntry {
  type: "input" | "output" | "system";
  content: string;
  timestamp: Date;
  role?: "user" | "model" | "system";
}

export function CLIChatbot() {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<LogEntry[]>([
    {
      type: "system",
      content: "OpsPilot CLI v1.0.4 initialized.",
      timestamp: new Date(),
    },
    {
      type: "system",
      content: "Connected to Agent Mesh. Ready for commands.",
      timestamp: new Date(),
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [history]);

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userCommand = input.trim();
    const newEntry: LogEntry = {
      type: "input",
      role: "user",
      content: userCommand,
      timestamp: new Date(),
    };

    setHistory((prev) => [...prev, newEntry]);
    setInput("");
    setIsLoading(true);

    if (userCommand.toLowerCase() === "clear") {
      setHistory([]);
      setIsLoading(false);
      return;
    }

    try {
      // Filter only user and model messages for the AI history
      const aiHistory = history
        .filter((entry) => entry.role === "user" || entry.role === "model")
        .map((entry) => ({
          role: entry.role!,
          content: entry.content,
        }));

      const response = await opsAgentChat({
        message: userCommand,
        history: aiHistory,
      });

      setHistory((prev) => [
        ...prev,
        {
          type: "output",
          role: "model",
          content: response.response,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      setHistory((prev) => [
        ...prev,
        {
          type: "output",
          content: "COMMAND_ERROR: Connection to AI mesh lost. Please retry.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col glass-card border-l border-white/5 rounded-none shadow-2xl">
      <CardHeader className="py-4 border-b border-white/5 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          <CardTitle className="text-sm font-code tracking-tight">
            OPS_PILOT_TERMINAL
          </CardTitle>
        </div>
        <div className="flex gap-1">
          <div className="h-2 w-2 rounded-full bg-red-500/50" />
          <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
          <div className="h-2 w-2 rounded-full bg-green-500/50" />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 flex flex-col overflow-hidden bg-black/20">
        <ScrollArea className="flex-1 p-4 font-code text-xs">
          <div className="space-y-2">
            {history.map((entry, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-muted-foreground opacity-50">
                  [{entry.timestamp.toLocaleTimeString([], { hour12: false })}]
                </span>
                {entry.type === "input" && (
                  <span className="text-primary flex items-center gap-1">
                    <ChevronRight className="h-3 w-3" /> {entry.content}
                  </span>
                )}
                {entry.type === "output" && (
                  <span className="text-foreground/90 whitespace-pre-wrap">
                    {entry.content}
                  </span>
                )}
                {entry.type === "system" && (
                  <span className="text-accent italic">{entry.content}</span>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2 animate-pulse">
                <span className="text-muted-foreground opacity-50">
                  [{new Date().toLocaleTimeString([], { hour12: false })}]
                </span>
                <span className="text-primary italic">
                  Processing command...
                </span>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-white/5 bg-black/40">
          <form onSubmit={handleCommand} className="flex items-center gap-2">
            <span className="text-primary font-bold">{">"}</span>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isLoading ? "Agent thinking..." : "Enter command..."}
              className="flex-1 bg-transparent border-none focus-visible:ring-0 h-8 font-code text-xs p-0 placeholder:text-muted-foreground/30"
              disabled={isLoading}
              autoFocus
            />
            <Button
              type="submit"
              size="icon"
              variant="ghost"
              className="h-6 w-6 text-primary hover:bg-primary/10"
              disabled={isLoading}
            >
              <Send className="h-3 w-3" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
