'use client'

import { useState } from 'react'
import { AlertTriangle, X, ChevronDown, ChevronUp, FileCode, Calendar, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Violation {
  type: string
  severity: 'error' | 'warning'
  message: string
  line?: number
}

interface Scan {
  id: string
  name: string
  date: string
  complexityScore: number
  status: 'passed' | 'warning' | 'critical'
  cssLines: number
  fileSize: string
  violations: Violation[]
}

interface ScanCardProps {
  scan: Scan
  onDelete: (id: string) => void
}

export function ScanCard({ scan, onDelete }: ScanCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const handleDelete = () => {
    setDeleting(true)
    setTimeout(() => {
      onDelete(scan.id)
    }, 150)
  }

  const getScoreColor = (score: number) => {
    if (score < 4) return 'text-terminal-success'
    if (score < 7) return 'text-terminal-warning'
    return 'text-terminal-error'
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      passed: 'bg-terminal-success/20 text-terminal-success border-terminal-success/30',
      warning: 'bg-terminal-warning/20 text-terminal-warning border-terminal-warning/30',
      critical: 'bg-terminal-error/20 text-terminal-error border-terminal-error/30'
    }
    return styles[status as keyof typeof styles] || styles.passed
  }

  return (
    <div 
      className={cn(
        "bg-terminal-card border border-terminal-border rounded-lg overflow-hidden transition-all duration-150",
        deleting && "opacity-0 scale-95"
      )}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium text-terminal-text truncate">{scan.name}</h3>
              <span className={cn("px-2 py-0.5 text-xs font-medium rounded-full border", getStatusBadge(scan.status))}>
                {scan.status}
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs text-terminal-text-secondary">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {scan.date}
              </span>
              <span className="flex items-center gap-1">
                <FileCode className="w-3 h-3" />
                {scan.cssLines} lines
              </span>
              <span>{scan.fileSize}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className={cn("text-2xl font-bold", getScoreColor(scan.complexityScore))}>
                {scan.complexityScore}
              </div>
              <div className="text-xs text-terminal-text-secondary">complexity</div>
            </div>
            <button
              onClick={handleDelete}
              className="p-1 hover:bg-terminal-error/20 hover:text-terminal-error rounded transition-colors"
              title="Delete scan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {scan.violations.length > 0 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-3 flex items-center gap-1 text-xs text-terminal-text-secondary hover:text-terminal-text transition-colors"
          >
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            <span>{scan.violations.length} violations</span>
          </button>
        )}
      </div>

      {expanded && scan.violations.length > 0 && (
        <div className="border-t border-terminal-border bg-terminal-bg/50">
          <div className="p-4 space-y-2">
            {scan.violations.map((violation, idx) => (
              <div 
                key={idx} 
                className={cn(
                  "flex items-start gap-2 text-sm p-2 rounded",
                  violation.severity === 'error' ? "bg-terminal-error/10" : "bg-terminal-warning/10"
                )}
              >
                <AlertCircle className={cn(
                  "w-4 h-4 shrink-0 mt-0.5",
                  violation.severity === 'error' ? "text-terminal-error" : "text-terminal-warning"
                )} />
                <div className="flex-1">
                  <p className={cn(
                    "font-medium",
                    violation.severity === 'error' ? "text-terminal-error" : "text-terminal-warning"
                  )}>
                    {violation.type}
                    {violation.line ? ` (line ${violation.line})` : ''}
                  </p>
                  <p className="text-terminal-text-secondary text-xs">{violation.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}