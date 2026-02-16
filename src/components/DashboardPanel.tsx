"use client";

import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, Clock, TrendingUp, Trash2, Plus, X } from "lucide-react";

interface Audit {
  id: string;
  name: string;
  date: string;
  complexity: number;
  issues: number;
  status: "completed" | "review" | "pending";
  cssInput: string;
  description: string;
}

interface DashboardPanelProps {
  audits: Audit[];
  setAudits: (audits: Audit[]) => void;
  onDelete: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sortBy: string;
  setSortBy: (s: string) => void;
  setToast: (toast: any) => void;
}

export function DashboardPanel({ audits, setAudits, onDelete, searchQuery, setSearchQuery, sortBy, setSortBy, setToast }: DashboardPanelProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [formError, setFormError] = useState("");

  const stats = useMemo(() => {
    const total = audits.length;
    const completed = audits.filter(a => a.status === "completed").length;
    const review = audits.filter(a => a.status === "review").length;
    const avgComplexity = total > 0 ? (audits.reduce((acc, a) => acc + a.complexity, 0) / total).toFixed(1) : "0.0";
    const totalIssues = audits.reduce((acc, a) => acc + a.issues, 0);
    return { total, completed, review, avgComplexity, totalIssues };
  }, [audits]);

  const filtered = audits
    .filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "date") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "complexity") return b.complexity - a.complexity;
      if (sortBy === "issues") return b.issues - a.issues;
      return 0;
    });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setFormError("Project name is required");
      return;
    }
    const newAudit: Audit = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      date: new Date().toISOString().split("T")[0],
      complexity: 0,
      issues: 0,
      status: "pending",
      cssInput: "",
    };
    setAudits([newAudit, ...audits]);
    setFormData({ name: "", description: "" });
    setFormError("");
    setShowForm(false);
    setToast({ message: "New audit created", type: "success" });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-card border border-default bg-raised">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-secondary uppercase tracking-wider">Total Audits</span>
            <TrendingUp className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-semibold text-primary">{stats.total}</div>
        </div>
        <div className="p-4 rounded-card border border-default bg-raised">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-secondary uppercase tracking-wider">Avg Complexity</span>
            <AlertTriangle className="w-4 h-4 text-warning" />
          </div>
          <div className="text-2xl font-semibold text-primary">{stats.avgComplexity}/10</div>
        </div>
        <div className="p-4 rounded-card border border-default bg-raised">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-secondary uppercase tracking-wider">Issues Found</span>
            <CheckCircle className="w-4 h-4 text-error" />
          </div>
          <div className="text-2xl font-semibold text-primary">{stats.totalIssues}</div>
        </div>
        <div className="p-4 rounded-card border border-default bg-raised">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-secondary uppercase tracking-wider">Pending Review</span>
            <Clock className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-semibold text-primary">{stats.review}</div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2 w-full sm:w-auto">
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search audits..." className="w-full sm:w-64 px-3 py-2 text-sm bg-base border border-default rounded-md focus:border-accent focus:outline-none" />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 text-sm bg-base border border-default rounded-md focus:border-accent focus:outline-none">
            <option value="date">Sort by Date</option>
            <option value="complexity">Sort by Complexity</option>
            <option value="issues">Sort by Issues</option>
          </select>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-3 py-2 text-sm font-medium bg-accent text-white rounded-md hover:bg-accent-hover transition-colors">
          <Plus className="w-4 h-4" />
          New Audit
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="p-4 rounded-card border border-default bg-raised space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-primary">Create New Audit</h3>
            <button type="button" onClick={() => setShowForm(false)} className="p-1 text-secondary hover:text-primary"><X className="w-4 h-4" /></button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-secondary mb-1">Project Name *</label>
              <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g., E-commerce Checkout Redesign" className={cn("w-full px-3 py-2 text-sm bg-base border rounded-md focus:border-accent focus:outline-none", formError ? "border-error" : "border-default")} />
              {formError && <p className="text-xs text-error mt-1">{formError}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1">Description</label>
              <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Brief description of the design system or component..." rows={3} className="w-full px-3 py-2 text-sm bg-base border border-default rounded-md focus:border-accent focus:outline-none resize-none" />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowForm(false)} className="px-3 py-1.5 text-sm font-medium text-secondary hover:text-primary hover:bg-hover rounded-md transition-colors">Cancel</button>
              <button type="submit" className="px-3 py-1.5 text-sm font-medium bg-accent text-white rounded-md hover:bg-accent-hover transition-colors">Create Audit</button>
            </div>
          </div>
        </form>
      )}

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-12 h-12 rounded-full bg-raised border border-default flex items-center justify-center mb-4">
            <CheckCircle className="w-6 h-6 text-tertiary" />
          </div>
          <h3 className="text-sm font-medium text-primary mb-1">No audits found</h3>
          <p className="text-xs text-secondary max-w-xs">{searchQuery ? "Try adjusting your search terms" : "Create your first audit to validate your design constraints"}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((audit) => (
            <div key={audit.id} className="group flex items-center justify-between p-4 rounded-card border border-default bg-raised hover:bg-hover transition-colors">
              <div className="flex-1 min-w-0 mr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-medium text-primary truncate">{audit.name}</h3>
                  <span className={cn("px-1.5 py-0.5 text-xs rounded-full", audit.status === "completed" && "bg-success/10 text-success", audit.status === "review" && "bg-warning/10 text-warning", audit.status === "pending" && "bg-tertiary/10 text-tertiary")}>{audit.status}</span>
                </div>
                <p className="text-xs text-secondary truncate">{audit.description}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-tertiary">
                  <span>{audit.date}</span>
                  <span>Complexity: {audit.complexity}</span>
                  <span>{audit.issues} issues</span>
                </div>
              </div>
              <button onClick={() => onDelete(audit.id)} className="opacity-0 group-hover:opacity-100 p-2 text-secondary hover:text-error hover:bg-error/10 rounded-md transition-all" aria-label="Delete audit"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}