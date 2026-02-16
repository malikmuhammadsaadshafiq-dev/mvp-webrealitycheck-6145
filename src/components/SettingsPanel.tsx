"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Moon, Sun, User, Download, ExternalLink } from "lucide-react";

interface SettingsPanelProps {
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
  exportData: () => void;
}

export function SettingsPanel({ darkMode, setDarkMode, exportData }: SettingsPanelProps) {
  const [userName, setUserName] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("web-reality-check-user");
    if (savedUser) setUserName(savedUser);
  }, []);

  const handleSave = () => {
    if (userName.trim()) {
      localStorage.setItem("web-reality-check-user", userName);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-lg font-semibold text-primary mb-1">Settings</h2>
        <p className="text-sm text-secondary">Manage your preferences and account settings</p>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-card border border-default bg-raised space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-accent/10"><User className="w-4 h-4 text-accent" /></div>
              <div>
                <h3 className="text-sm font-medium text-primary">Display Name</h3>
                <p className="text-xs text-secondary">Used for attribution in exported reports</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="e.g., Sarah Chen" className="flex-1 px-3 py-2 text-sm bg-base border border-default rounded-md focus:border-accent focus:outline-none" />
            <button onClick={handleSave} disabled={!userName.trim()} className="px-4 py-2 text-sm font-medium bg-accent text-white rounded-md hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors">{saved ? "Saved!" : "Save"}</button>
          </div>
        </div>

        <div className="p-4 rounded-card border border-default bg-raised">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-accent/10">{darkMode ? <Moon className="w-4 h-4 text-accent" /> : <Sun className="w-4 h-4 text-accent" />}</div>
              <div>
                <h3 className="text-sm font-medium text-primary">Appearance</h3>
                <p className="text-xs text-secondary">{darkMode ? "Dark mode enabled" : "Light mode enabled"}</p>
              </div>
            </div>
            <button onClick={() => setDarkMode(!darkMode)} className={cn("relative inline-flex h-6 w-11 items-center rounded-full transition-colors", darkMode ? "bg-accent" : "bg-tertiary/30")}>
              <span className={cn("inline-block h-4 w-4 transform rounded-full bg-white transition-transform", darkMode ? "translate-x-6" : "translate-x-1")} />
            </button>
          </div>
        </div>

        <div className="p-4 rounded-card border border-default bg-raised">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-accent/10"><Download className="w-4 h-4 text-accent" /></div>
              <div>
                <h3 className="text-sm font-medium text-primary">Export Data</h3>
                <p className="text-xs text-secondary">Download all audit data as JSON</p>
              </div>
            </div>
            <button onClick={exportData} className="px-3 py-1.5 text-sm font-medium border border-default rounded-md hover:bg-hover transition-colors">Export</button>
          </div>
        </div>

        <div className="p-4 rounded-card border border-default bg-raised">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-accent/10 mt-0.5"><ExternalLink className="w-4 h-4 text-accent" /></div>
            <div>
              <h3 className="text-sm font-medium text-primary mb-1">About WebRealityCheck</h3>
              <p className="text-xs text-secondary leading-relaxed mb-2">Inspired by community feedback from r/webdev. This tool helps bridge the gap between design and development by validating UI constraints before handoff.</p>
              <a href="https://reddit.com/r/webdev/comments/1r14g35/ui_designers_please_for_the_love_of_all_that_is/" target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline inline-flex items-center gap-1">View original discussion <ExternalLink className="w-3 h-3" /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}