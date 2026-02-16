'use client'

import { useState } from 'react'
import { Smartphone, Tablet, Monitor, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

const BREAKPOINTS = [
  { name: 'Mobile', width: 375, height: 667, icon: Smartphone },
  { name: 'Tablet', width: 768, height: 1024, icon: Tablet },
  { name: 'Desktop', width: 1440, height: 900, icon: Monitor },
]

const COMMON_ISSUES = [
  { bp: '320px', issue: 'iPhone SE/mini width', severity: 'critical' },
  { bp: '375px', issue: 'Standard mobile width', severity: 'passed' },
  { bp: '768px', issue: 'Tablet portrait', severity: 'passed' },
  { bp: '1024px', issue: 'Tablet landscape / Small laptop', severity: 'warning' },
  { bp: '1440px', issue: 'Standard desktop', severity: 'passed' },
  { bp: '1920px', issue: 'Large desktop', severity: 'passed' },
  { bp: '2560px', issue: '2K/4K displays', severity: 'warning' },
]

export function BreakpointSimulator() {
  const [activeBreakpoint, setActiveBreakpoint] = useState(1)
  const [customWidth, setCustomWidth] = useState('')

  const currentBp = BREAKPOINTS[activeBreakpoint]
  const Icon = currentBp.icon

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-terminal-text">Responsive Reality Check</h3>
        <div className="flex items-center gap-2">
          {BREAKPOINTS.map((bp, idx) => {
            const IconComponent = bp.icon
            return (
              <button
                key={bp.name}
                onClick={() => setActiveBreakpoint(idx)}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  activeBreakpoint === idx 
                    ? "bg-terminal-accent/20 text-terminal-accent" 
                    : "bg-terminal-card text-terminal-text-secondary hover:text-terminal-text"
                )}
                title={bp.name}
              >
                <IconComponent className="w-4 h-4" />
              </button>
            )
          })}
        </div>
      </div>

      <div className="bg-terminal-card border border-terminal-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-terminal-accent" />
            <span className="font-medium text-terminal-text">{currentBp.name}</span>
            <span className="text-terminal-text-secondary text-sm">
              ({currentBp.width} × {currentBp.height})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-terminal-text-secondary">Test custom:</span>
            <input
              type="text"
              value={customWidth}
              onChange={(e) => setCustomWidth(e.target.value)}
              placeholder="e.g., 412px"
              className="w-20 h-7 px-2 bg-terminal-bg border border-terminal-border rounded text-xs text-terminal-text focus:border-terminal-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="relative bg-terminal-bg border border-terminal-border rounded overflow-hidden" style={{ maxWidth: '100%' }}>
          <div 
            className="border-r border-dashed border-terminal-accent/50 bg-terminal-accent/5 flex items-center justify-center transition-all duration-300"
            style={{ 
              width: customWidth ? Math.min(parseInt(customWidth) || currentBp.width, 100) + '%' : '100%',
              maxWidth: customWidth || currentBp.width,
              height: '200px'
            }}
          >
            <div className="text-center p-4">
              <div className="text-terminal-accent font-mono text-lg mb-1">
                {customWidth || currentBp.width}px
              </div>
              <div className="text-terminal-text-secondary text-xs">
                Viewport width
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="p-2 bg-terminal-bg rounded border border-terminal-border">
            <div className="text-xs text-terminal-text-secondary">Content Width</div>
            <div className="font-mono text-terminal-text">{customWidth || currentBp.width}px</div>
          </div>
          <div className="p-2 bg-terminal-bg rounded border border-terminal-border">
            <div className="text-xs text-terminal-text-secondary">Scale Factor</div>
            <div className="font-mono text-terminal-text">1x</div>
          </div>
          <div className="p-2 bg-terminal-bg rounded border border-terminal-border">
            <div className="text-xs text-terminal-text-secondary">Orientation</div>
            <div className="font-mono text-terminal-text">Portrait</div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-medium text-terminal-text-secondary uppercase tracking-wider">
          Common Breakpoint Issues
        </h4>
        <div className="space-y-1">
          {COMMON_ISSUES.map((issue) => (
            <div 
              key={issue.bp}
              className="flex items-center justify-between p-2 bg-terminal-card rounded border border-terminal-border"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-terminal-accent w-16">{issue.bp}</span>
                <span className="text-sm text-terminal-text">{issue.issue}</span>
              </div>
              {issue.severity !== 'passed' && (
                <AlertTriangle className={cn(
                  "w-4 h-4",
                  issue.severity === 'critical' ? "text-terminal-error" : "text-terminal-warning"
                )} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}