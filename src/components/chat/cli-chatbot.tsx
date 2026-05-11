"use client"

import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Send, ChevronRight, Square, Play } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';

interface LogEntry {
  type: 'input' | 'output' | 'system';
  content: string;
  timestamp: Date;
}

export function CLIChatbot() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([
    { type: 'system', content: 'OpsPilot CLI v1.0.4 initialized.', timestamp: new Date() },
    { type: 'system', content: 'Connected to Agent Mesh. Ready for commands.', timestamp: new Date() },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userCommand = input.trim();
    setHistory(prev => [...prev, { type: 'input', content: userCommand, timestamp: new Date() }]);
    setInput('');

    // Mock CLI responses
    setTimeout(() => {
      let response = "";
      const cmd = userCommand.toLowerCase();

      if (cmd.includes('status')) {
        response = "SYSTEM_STATUS: Operational. 4 Agents active. 0 critical errors.";
      } else if (cmd.includes('logs')) {
        response = "LOG_STREAM: Streaming last 5 entries from api-gateway...";
      } else if (cmd.includes('fix')) {
        response = "RESOLVER: Identifying potential fixes for recent anomalies...";
      } else if (cmd.includes('help')) {
        response = "AVAILABLE_COMMANDS: status, logs, fix, clear, analyze <id>, health";
      } else if (cmd === 'clear') {
        setHistory([]);
        return;
      } else {
        response = `COMMAND_ERROR: Unknown command '${userCommand}'. Type 'help' for options.`;
      }

      setHistory(prev => [...prev, { type: 'output', content: response, timestamp: new Date() }]);
    }, 500);
  };

  return (
    <Card className="h-full flex flex-col glass-card border-l border-white/5 rounded-none shadow-2xl">
      <CardHeader className="py-4 border-b border-white/5 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          <CardTitle className="text-sm font-code tracking-tight">OPS_PILOT_TERMINAL</CardTitle>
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
                {entry.type === 'input' && (
                  <span className="text-primary flex items-center gap-1">
                    <ChevronRight className="h-3 w-3" /> {entry.content}
                  </span>
                )}
                {entry.type === 'output' && (
                  <span className="text-foreground/90">{entry.content}</span>
                )}
                {entry.type === 'system' && (
                  <span className="text-accent italic">{entry.content}</span>
                )}
              </div>
            ))}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t border-white/5 bg-black/40">
          <form onSubmit={handleCommand} className="flex items-center gap-2">
            <span className="text-primary font-bold">{'>'}</span>
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter command..."
              className="flex-1 bg-transparent border-none focus-visible:ring-0 h-8 font-code text-xs p-0 placeholder:text-muted-foreground/30"
              autoFocus
            />
            <Button type="submit" size="icon" variant="ghost" className="h-6 w-6 text-primary hover:bg-primary/10">
              <Send className="h-3 w-3" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
