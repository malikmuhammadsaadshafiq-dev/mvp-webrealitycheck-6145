"use client";

import { cn } from "@/lib/utils";
import { ScanLine, Monitor, LayoutDashboard, Settings, ChevronLeft, ChevronRight, AlertTriangle } from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

export function Sidebar({ activeTab, setActiveTab, collapsed, setCollapsed }: SidebarProps) {
  const items = [
    { id: "scanner", label: "CSS Scanner", icon: ScanLine },
    { id: "responsive", label: "Responsive Check", icon: Monitor },
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className={cn("fixed left-0 top-0 h-screen bg-raised border-r border-border flex flex-col transition-all duration-150 ease-out z-50", collapsed ? "w-sidebar-collapsed" : "w-sidebar")}>
      <div className="h-topbar border-b border-border flex items-center px-3 justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-accent" />
            <span className="font-semibold text-sm text-primary">WebRealityCheck</span>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-md hover:bg-hover text-secondary hover:text-primary transition-colors">
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 py-2 px-2 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn("w-full flex items-center gap-3 px-2 py-2 rounded-md text-sm font-medium transition-colors", isActive ? "bg-accent/10 text-accent" : "text-secondary hover:bg-hover hover:text-primary", collapsed && "justify-center px-0")}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="p-3 border-t border-border">
          <p className="text-xs text-tertiary leading-relaxed">Inspired by community feedback from r/webdev</p>
        </div>
      )}
    </aside>
  );
}