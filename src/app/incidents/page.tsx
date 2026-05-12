import React from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  Eye,
  ArrowRight,
  Filter,
  Search,
  History,
} from "lucide-react";
import { activeIncidents } from "@/lib/mock-data";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function IncidentsPage() {
  return (
    <div className="flex min-h-screen bg-transparent">
      <AppSidebar />
      <SidebarInset className="bg-transparent">
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/30 bg-background/20 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-primary" />
            <h1 className="font-headline text-xl font-semibold">
              Incident Management
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <History className="mr-2 h-4 w-4" /> Archive
            </Button>
          </div>
        </header>

        <main className="p-6 space-y-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search incidents..."
                className="pl-9 glass-card border-white/5"
              />
            </div>
            <Button variant="outline" size="sm" className="h-10">
              <Filter className="mr-2 h-4 w-4" /> Filter
            </Button>
          </div>

          <div className="space-y-4">
            {activeIncidents.map((incident) => (
              <Card
                key={incident.id}
                className="glass-card hover:border-primary/50 transition-all group"
              >
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl ${
                        incident.severity === "CRITICAL"
                          ? "bg-destructive/10 text-destructive"
                          : "bg-orange-500/10 text-orange-500"
                      }`}
                    >
                      <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold">
                          {incident.title}
                        </span>
                        <Badge
                          className={`${
                            incident.severity === "CRITICAL"
                              ? "bg-destructive"
                              : "bg-orange-500"
                          } text-white`}
                        >
                          {incident.severity}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{incident.id}</span>
                        <span>•</span>
                        <span>{incident.category}</span>
                        <span>•</span>
                        <span>Detected {incident.detectedAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        AI Confidence
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-24 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${incident.aiConfidence}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-primary">
                          {incident.aiConfidence}%
                        </span>
                      </div>
                    </div>
                    <div className="h-10 w-[1px] bg-border mx-2" />
                    <Button
                      asChild
                      variant="outline"
                      className="border-white/5 hover:bg-primary hover:text-white hover:border-primary transition-all"
                    >
                      <Link href={`/incidents/${incident.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        Analyze
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="p-12 border-dashed border-2 flex flex-col items-center justify-center bg-muted/10 opacity-60">
            <History className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">Historical Insight</h3>
            <p className="text-sm text-muted-foreground text-center max-w-sm mt-2">
              All resolved incidents are automatically vectorized and stored in
              our semantic memory for future resolution training.
            </p>
          </Card>
        </main>
      </SidebarInset>
    </div>
  );
}
