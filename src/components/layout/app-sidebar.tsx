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
  LogOut,
  User,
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
import { useUser, useAuth } from "@/firebase";
import { logout } from "@/firebase/auth/auth-service";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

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
  const { user } = useUser();
  const auth = useAuth();

  const handleLogout = async () => {
    try {
      await logout(auth);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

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
      <SidebarFooter className="p-4 space-y-4">
        {/* User Profile Section */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/5 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:border-none">
          <Avatar className="h-8 w-8 border border-primary/20">
            <AvatarImage src={user?.photoURL || ""} />
            <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-bold">
              {user?.email?.substring(0, 2).toUpperCase() || <User className="h-4 w-4" />}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="text-[11px] font-bold truncate">
              {user?.displayName || "Operator"}
            </span>
            <span className="text-[9px] text-muted-foreground truncate">
              {user?.email}
            </span>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="ml-auto h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 group-data-[collapsible=icon]:hidden"
            onClick={handleLogout}
          >
            <LogOut className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="space-y-2 group-data-[collapsible=icon]:hidden">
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
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
