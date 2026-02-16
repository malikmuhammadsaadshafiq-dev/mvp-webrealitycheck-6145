"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Smartphone, Tablet, Monitor, RotateCcw } from "lucide-react";

const breakpoints = [
  { name: "Mobile", width: 375, icon: Smartphone },
  { name: "Tablet", width: 768, icon: Tablet },
  { name: "Desktop", width: 1440, icon: Monitor },
  { name: "Wide", width: 1920, icon: Monitor },
];

export function ResponsivePanel() {
  const [currentWidth, setCurrentWidth] = useState(768);
  const [customWidth, setCustomWidth] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-primary">Responsive Reality Check</h2>
        <div className="flex items-center gap-2">
          <input type="number" value={customWidth} onChange={(e) => setCustomWidth(e.target.value)} placeholder="Custom width" className="w-24 px-2 py-1.5 text-sm bg-base border border-default rounded-md focus:border-accent focus:outline-none" />
          <button onClick={() => customWidth && setCurrentWidth(parseInt(customWidth))} className="px-3 py-1.5 text-sm font-medium bg-raised border border-default rounded-md hover:bg-hover transition-colors">Apply</button>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {breakpoints.map((bp) => {
          const Icon = bp.icon;
          const isActive = currentWidth === bp.width;
          return (
            <button key={bp.name} onClick={() => setCurrentWidth(bp.width)} className={cn("flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors", isActive ? "bg-accent text-white" : "bg-raised text-secondary hover:bg-hover hover:text-primary")}>
              <Icon className="w-4 h-4" />
              {bp.name}
              <span className="text-xs opacity-70">{bp.width}px</span>
            </button>
          );
        })}
        <button onClick={() => setCurrentWidth(768)} className="p-2 text-secondary hover:text-primary hover:bg-hover rounded-md transition-colors" title="Reset"><RotateCcw className="w-4 h-4" /></button>
      </div>

      <div className="border border-default rounded-card overflow-hidden bg-base">
        <div className="px-3 py-2 border-b border-default bg-raised flex items-center justify-between">
          <span className="text-xs font-medium text-secondary uppercase tracking-wider">Viewport: {currentWidth}px</span>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-error/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-warning/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-success/50" />
          </div>
        </div>
        <div className="p-4 overflow-auto">
          <div className="mx-auto bg-raised border border-default rounded-card transition-all duration-300 ease-out-expo" style={{ width: currentWidth > 800 ? 800 : currentWidth, maxWidth: "100%" }}>
            <div className="p-4 space-y-4">
              <div className="h-8 w-3/4 bg-hover rounded animate-pulse" />
              <div className="grid grid-cols-3 gap-3">
                <div className="h-24 bg-hover rounded" />
                <div className="h-24 bg-hover rounded" />
                <div className="h-24 bg-hover rounded" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-full bg-hover rounded" />
                <div className="h-3 w-5/6 bg-hover rounded" />
                <div className="h-3 w-4/6 bg-hover rounded" />
              </div>
              <div className="flex gap-2">
                <div className="h-8 w-24 bg-accent/20 rounded" />
                <div className="h-8 w-24 bg-hover rounded" />
              </div>
            </div>
          </div>
        </div>
        <div className="px-3 py-2 border-t border-default bg-raised text-xs text-secondary">Simulating layout at {currentWidth}px width. Check for overflow, truncation, and stacking issues.</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-card border border-default bg-raised">
          <h4 className="text-sm font-medium text-primary mb-1">Container Queries</h4>
          <p className="text-xs text-secondary">Consider using container queries instead of media queries for component-level responsiveness.</p>
        </div>
        <div className="p-4 rounded-card border border-default bg-raised">
          <h4 className="text-sm font-medium text-primary mb-1">Touch Targets</h4>
          <p className="text-xs text-secondary">Ensure interactive elements are at least 44x44px on mobile viewports.</p>
        </div>
        <div className="p-4 rounded-card border border-default bg-raised">
          <h4 className="text-sm font-medium text-primary mb-1">Viewport Units</h4>
          <p className="text-xs text-secondary">Avoid vh units on mobile due to dynamic browser chrome affecting calculations.</p>
        </div>
      </div>
    </div>
  );
}