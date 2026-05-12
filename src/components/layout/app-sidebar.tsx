"use client";

import * as React from "react";
import {
  LayoutDashboard,
  Terminal,
  AlertTriangle,
  Bot,
  FileText,
  Settings,
  Zap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar";

const mainItems = [
  { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
  { title: "Live Logs", icon: Terminal, url: "/logs" },
  { title: "Incidents", icon: AlertTriangle, url: "/incidents" },
  { title: "AI Agents", icon: Bot, url: "/agents" },
  { title: "Reports", icon: FileText, url: "/reports" },
];

const settingItems = [{ title: "Settings", icon: Settings, url: "/settings" }];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-border/30 bg-background/20 backdrop-blur-md"
    >
      <SidebarHeader className="p-4 flex flex-row items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary cyber-glow">
          <Zap className="h-5 w-5 text-white" />
        </div>
        <span className="font-headline text-lg font-bold tracking-tight group-data-[collapsible=icon]:hidden">
          OpsPilot <span className="text-primary">AI</span>
        </span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Operations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    tooltip={item.title}
                  >
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    tooltip={item.title}
                  >
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 group-data-[collapsible=icon]:hidden space-y-2">
        <div className="flex items-center gap-2 rounded-lg border border-primary/20 p-2 bg-primary/5">
          <Sparkles className="h-4 w-4 text-primary" />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-primary">
              Gemini 2.5 Flash
            </span>
            <span className="text-[9px] text-muted-foreground uppercase tracking-widest">
              Active Intelligence
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border/50 p-2 bg-muted/20">
          <ShieldCheck className="h-4 w-4 text-accent" />
          <div className="flex flex-col">
            <span className="text-xs font-medium">Enterprise Mode</span>
            <span className="text-[10px] text-muted-foreground">
              Status: Shield Active
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
