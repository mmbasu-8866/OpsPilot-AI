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
    <Card className="h-full flex flex-col glass-card border-none rounded-none shadow-none bg-black/40 backdrop-blur-3xl">
      <CardHeader className="py-5 px-6 border-b border-white/5 flex flex-row items-center justify-between bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-md bg-primary/10 border border-primary/20">
            <Terminal className="h-4 w-4 text-primary" />
          </div>
          <div className="flex flex-col">
            <CardTitle className="text-[11px] font-code font-bold tracking-[0.1em] text-foreground/90 uppercase">
              OpsPilot Terminal
            </CardTitle>
            <span className="text-[9px] text-muted-foreground font-code">SECURE_NODE_04 // AES-256</span>
          </div>
        </div>
        <div className="flex gap-1.5 opacity-50">
          <div className="h-2 w-2 rounded-full bg-red-500/80" />
          <div className="h-2 w-2 rounded-full bg-yellow-500/80" />
          <div className="h-2 w-2 rounded-full bg-green-500/80" />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 flex flex-col overflow-hidden">
        <ScrollArea className="flex-1 p-6 font-code text-[11px] leading-relaxed custom-scrollbar">
          <div className="space-y-4">
            {history.map((entry, i) => (
              <div key={i} className="flex flex-col gap-1.5 group">
                <div className="flex items-center gap-2 opacity-30 group-hover:opacity-60 transition-opacity">
                  <span className="text-[9px] bg-white/5 px-1.5 py-0.5 rounded border border-white/5 font-medium">
                    {entry.timestamp.toLocaleTimeString([], { hour12: false })}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent" />
                </div>
                <div className="flex gap-3 px-1">
                  {entry.type === "input" && (
                    <div className="flex gap-2 text-primary/90 font-bold">
                      <span className="opacity-50 tracking-tighter">{">"}</span>
                      <span className="break-all">{entry.content}</span>
                    </div>
                  )}
                  {entry.type === "output" && (
                    <div className="text-foreground/80 whitespace-pre-wrap pl-4 border-l border-white/5 leading-relaxed selection:bg-primary/30">
                      {entry.content}
                    </div>
                  )}
                  {entry.type === "system" && (
                    <div className="text-accent/70 italic flex items-center gap-2 font-medium">
                      <div className="h-1 w-1 rounded-full bg-accent animate-pulse" />
                      {entry.content}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex flex-col gap-1.5 animate-pulse">
                <div className="flex items-center gap-2 opacity-30">
                  <span className="text-[9px] bg-white/5 px-1.5 py-0.5 rounded border border-white/5 font-medium">
                    {new Date().toLocaleTimeString([], { hour12: false })}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent" />
                </div>
                <div className="flex gap-3 px-1">
                  <span className="text-primary italic font-medium ml-4">
                    Agent executing sequence...
                  </span>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-5 border-t border-white/5 bg-black/40">
          <form onSubmit={handleCommand} className="flex items-center gap-3 bg-white/[0.03] border border-white/5 rounded-xl px-4 py-1.5 focus-within:border-primary/40 focus-within:bg-white/[0.06] transition-all">
            <span className="text-primary font-bold text-xs opacity-70 tracking-tighter">{">_"}</span>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isLoading ? "Kernel processing..." : "Enter command hash..."}
              className="flex-1 bg-transparent border-none focus-visible:ring-0 h-9 font-code text-[11px] p-0 placeholder:text-muted-foreground/20 selection:bg-primary/30"
              disabled={isLoading}
              autoFocus
            />
            <Button
              type="submit"
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-primary hover:bg-primary/10 hover:text-primary rounded-lg transition-all"
              disabled={isLoading || !input.trim()}
            >
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
          <div className="mt-3 px-2 flex justify-between items-center opacity-30 select-none">
            <span className="text-[8px] font-code tracking-[0.3em] uppercase">Status: 0x00_READY</span>
            <span className="text-[8px] font-code tracking-[0.3em] uppercase">Auth: G_USER_ADMIN</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
