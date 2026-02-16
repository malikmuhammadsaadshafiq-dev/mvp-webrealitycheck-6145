"use client";

import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { Upload, AlertCircle, Check, Trash2, FileWarning } from "lucide-react";

interface Issue {
  type: "error" | "warning" | "info";
  message: string;
  line?: number;
}

interface ScannerPanelProps {
  audits: any[];
  setAudits: (audits: any[]) => void;
  setToast: (toast: any) => void;
}

export function ScannerPanel({ audits, setAudits, setToast }: ScannerPanelProps) {
  const [cssInput, setCssInput] = useState("");
  const [issues, setIssues] = useState<Issue[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const analyzeCSS = (css: string) => {
    const foundIssues: Issue[] = [];
    const lines = css.split("\n");
    
    const zIndexRegex = /z-index:\s*(\d+)/gi;
    let match;
    while ((match = zIndexRegex.exec(css)) !== null) {
      const value = parseInt(match[1]);
      if (value > 100) {
        foundIssues.push({ type: "error", message: `Excessive z-index value (${value}) detected. Consider using stacking contexts instead.`, line: css.substring(0, match.index).split("\n").length });
      }
    }

    const fixedHeightRegex = /height:\s*\d+(px|rem)/gi;
    while ((match = fixedHeightRegex.exec(css)) !== null) {
      if (css.substring(match.index - 50, match.index).includes("media")) continue;
      foundIssues.push({ type: "warning", message: "Fixed height detected. Use min-height or flex/grid layouts for responsiveness.", line: css.substring(0, match.index).split("\n").length });
    }

    const importantRegex = /!important/gi;
    let importantCount = 0;
    while ((match = importantRegex.exec(css)) !== null) importantCount++;
    if (importantCount > 0) {
      foundIssues.push({ type: importantCount > 3 ? "error" : "warning", message: `${importantCount} instances of !important found. Indicates specificity wars.` });
    }

    if (css.includes("position: absolute") && !css.includes("position: relative")) {
      foundIssues.push({ type: "warning", message: "Absolute positioning without explicit relative parent context." });
    }

    if (css.includes("body {") && css.includes("overflow: hidden")) {
      foundIssues.push({ type: "error", message: "Preventing body scroll can break mobile viewport behavior." });
    }

    return foundIssues;
  };

  const calculateScore = (issueCount: number) => {
    return Math.max(0, Math.min(10, 10 - issueCount * 0.5));
  };

  const handleAnalyze = () => {
    if (!cssInput.trim()) return;
    setAnalyzing(true);
    setTimeout(() => {
      const found = analyzeCSS(cssInput);
      setIssues(found);
      const newScore = calculateScore(found.length);
      setScore(newScore);
      setAnalyzing(false);
      
      if (audits.length > 0 && audits[0].status === "pending") {
        const updated = [...audits];
        updated[0].issues = found.length;
        updated[0].complexity = Math.min(10, 1 + found.length * 0.8);
        updated[0].status = "review";
        updated[0].cssInput = cssInput;
        setAudits(updated);
      }
    }, 300);
  };

  const handleFile = (file: File) => {
    if (file.size > 1024 * 1024) {
      setToast({ message: "File too large (max 1MB)", type: "error" });
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setCssInput(text);
      setToast({ message: `Loaded ${file.name}`, type: "success" });
    };
    reader.readAsText(file);
  };

  const clearInput = () => {
    setCssInput("");
    setIssues([]);
    setScore(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-primary">CSS Constraint Scanner</h2>
        <div className="flex gap-2">
          <button onClick={clearInput} className="px-3 py-1.5 text-sm font-medium text-secondary hover:text-primary hover:bg-hover rounded-md transition-colors">Clear</button>
          <button onClick={handleAnalyze} disabled={!cssInput.trim() || analyzing} className="px-3 py-1.5 text-sm font-medium bg-accent text-white rounded-md hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors">{analyzing ? "Analyzing..." : "Analyze CSS"}</button>
        </div>
      </div>

      <div onDrop={(e) => { e.preventDefault(); setDragActive(false); const file = e.dataTransfer.files[0]; if (file && file.name.endsWith(".css")) { handleFile(file); } else { setToast({ message: "Please drop a .css file", type: "error" }); } }} onDragOver={(e) => { e.preventDefault(); setDragActive(true); }} onDragLeave={() => setDragActive(false)} className={cn("relative border-2 border-dashed rounded-card p-6 transition-colors", dragActive ? "border-accent bg-accent/10" : "border-default bg-base")}>
        <textarea value={cssInput} onChange={(e) => setCssInput(e.target.value)} placeholder="Paste CSS here or drop a .css file..." className="w-full h-64 bg-transparent text-sm text-primary placeholder:text-tertiary resize-none focus:outline-none font-mono" spellCheck={false} />
        <input ref={fileInputRef} type="file" accept=".css" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} className="hidden" />
        {!cssInput && (
          <button onClick={() => fileInputRef.current?.click()} className="absolute inset-0 flex flex-col items-center justify-center text-secondary hover:text-primary transition-colors">
            <Upload className="w-8 h-8 mb-2" />
            <span className="text-sm">Drop CSS file or click to browse</span>
          </button>
        )}
      </div>

      {score !== null && (
        <div className="p-4 rounded-card border border-default bg-raised">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-secondary uppercase tracking-wider">Dev Handoff Score</h3>
            <span className={cn("text-2xl font-bold", score >= 7 ? "text-success" : score >= 4 ? "text-warning" : "text-error")}>{score}/10</span>
          </div>
          <div className="w-full bg-base rounded-full h-2">
            <div className={cn("h-2 rounded-full transition-all duration-500", score >= 7 ? "bg-success" : score >= 4 ? "bg-warning" : "bg-error")} style={{ width: `${score * 10}%` }} />
          </div>
          <p className="text-xs text-secondary mt-2">
            {score >= 8 ? "Build complexity is low. This design should be straightforward to implement." : score >= 5 ? "Moderate complexity. Review flagged issues before handoff." : "High complexity. Significant refactoring recommended."}
          </p>
        </div>
      )}

      {issues.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-secondary uppercase tracking-wider">Analysis Results ({issues.length} issues)</h3>
          <div className="space-y-2">
            {issues.map((issue, idx) => (
              <div key={idx} className={cn("flex items-start gap-3 p-3 rounded-card border", issue.type === "error" && "bg-error/10 border-error/20 text-error", issue.type === "warning" && "bg-warning/10 border-warning/20 text-warning", issue.type === "info" && "bg-accent/10 border-accent/20 text-accent")}>
                {issue.type === "error" ? <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> : <FileWarning className="w-4 h-4 mt-0.5 flex-shrink-0" />}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{issue.message}</p>
                  {issue.line && <p className="text-xs opacity-70 mt-0.5">Line {issue.line}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {cssInput && issues.length === 0 && !analyzing && (
        <div className="flex items-center gap-2 p-3 rounded-card bg-success/10 border border-success/20 text-success">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">No major constraints detected. Looking good!</span>
        </div>
      )}
    </div>
  );
}
}
