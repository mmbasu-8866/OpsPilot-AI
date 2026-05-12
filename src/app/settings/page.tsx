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
import {
  Settings,
  Database,
  Key,
  Bell,
  Cloud,
  Globe,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <SidebarInset className="bg-background">
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/20 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            <h1 className="font-headline text-xl font-semibold">
              Settings & Configuration
            </h1>
          </div>
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 cyber-glow"
          >
            <Save className="mr-2 h-4 w-4" /> Save Changes
          </Button>
        </header>

        <main className="p-6 max-w-4xl space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cloud className="h-5 w-5 text-primary" /> Cloud Provider
                Integration
              </CardTitle>
              <CardDescription>
                Manage your infrastructure credentials and monitoring endpoints.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Google Cloud Project ID</Label>
                  <Input
                    placeholder="opspilot-prod-9921"
                    className="bg-muted/30 border-white/5"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Default Region</Label>
                  <Input
                    placeholder="us-central1"
                    className="bg-muted/30 border-white/5"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-muted/20">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">
                    Automatic Remediation
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Allow AI to execute fix commands directly.
                  </span>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-accent" /> ElasticSearch
                Configuration
              </CardTitle>
              <CardDescription>
                Vector store and log indexing settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Elastic Cloud Endpoint</Label>
                <Input
                  value="https://opspilot-cluster.es.us-central1.gcp.cloud.es.io"
                  readOnly
                  className="bg-muted/30 border-white/5 font-code text-xs"
                />
              </div>
              <Separator className="my-4 opacity-50" />
              <div className="grid grid-cols-2 gap-8">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">
                      Semantic Indexing
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Vectorize all historical incidents.
                    </span>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">
                      Real-time Ingestion
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Log streaming via WebSockets.
                    </span>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-orange-400" /> Notifications &
                Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Slack Webhook URL</Label>
                <Input
                  type="password"
                  placeholder="Enter your Slack webhook URL here"
                  className="bg-muted/30 border-white/5"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">Severity Alerts</span>
                  <span className="text-xs text-muted-foreground">
                    Only notify for HIGH and CRITICAL severity.
                  </span>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </div>
  );
}
