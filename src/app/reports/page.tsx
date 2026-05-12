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
  FileText,
  Download,
  ExternalLink,
  PlusCircle,
  Clock,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ReportsPage() {
  const reports = [
    {
      id: "REP-001",
      title: "Post-Mortem: K8s Outage us-west-2",
      date: "2024-05-18",
      severity: "CRITICAL",
      status: "Finalized",
    },
    {
      id: "REP-002",
      title: "Monthly Infrastructure Health Summary",
      date: "2024-05-01",
      severity: "LOW",
      status: "Archived",
    },
    {
      id: "REP-003",
      title: "Security Incident: Unauthorized API Scan",
      date: "2024-04-25",
      severity: "HIGH",
      status: "Finalized",
    },
  ];

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <SidebarInset className="bg-background">
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <h1 className="font-headline text-xl font-semibold">
              Incident Reports
            </h1>
          </div>
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 cyber-glow"
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Generate New Report
          </Button>
        </header>

        <main className="p-6 space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="glass-card">
              <CardHeader className="pb-2">
                <CardDescription>Average Time to Report</CardDescription>
                <CardTitle className="text-2xl font-headline">14.2m</CardTitle>
              </CardHeader>
            </Card>
            <Card className="glass-card">
              <CardHeader className="pb-2">
                <CardDescription>AI Generated Content</CardDescription>
                <CardTitle className="text-2xl font-headline">94%</CardTitle>
              </CardHeader>
            </Card>
            <Card className="glass-card">
              <CardHeader className="pb-2">
                <CardDescription>Resolution Success</CardDescription>
                <CardTitle className="text-2xl font-headline">88.5%</CardTitle>
              </CardHeader>
            </Card>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-headline font-semibold">
              Recent Post-Mortems
            </h2>
            {reports.map((report) => (
              <Card
                key={report.id}
                className="glass-card hover:bg-muted/30 transition-colors"
              >
                <CardContent className="p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold">{report.title}</span>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                        <span>{report.id}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {report.date}
                        </span>
                        <Badge
                          variant="outline"
                          className="text-[10px] py-0 h-4"
                        >
                          {report.severity}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs text-green-500 mr-4">
                      <CheckCircle className="h-3 w-3" /> {report.status}
                    </div>
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
