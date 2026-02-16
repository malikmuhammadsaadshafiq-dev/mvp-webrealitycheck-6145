'use client'

import { useState, useEffect } from 'react'
import { 
  Terminal, 
  LayoutDashboard, 
  Settings, 
  Trash2, 
  Download, 
  Search, 
  ChevronDown,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Activity,
  FileCode,
  Zap,
  Monitor,
  User,
  Moon,
  Sun,
  Copy,
  Github
} from 'lucide-react'
import { Scanner } from '@/components/Scanner'
import { ScanCard } from '@/components/ScanCard'
import { BreakpointSimulator } from '@/components/BreakpointSimulator'
import { cn, calculateComplexity, analyzeCSSContent } from '@/lib/utils'

type Violation = {
  type: 'z-index' | 'fixed-height' | 'breakpoint' | 'contrast' | 'animation'
  severity: 'error' | 'warning'
  message: string
  line?: number
}

type Scan = {
  id: string
  name: string
  date: string
  complexityScore: number
  status: 'passed' | 'warning' | 'critical'
  cssLines: number
  fileSize: string
  violations: Violation[]
}

type Toast = {
  message: string
  type: 'success' | 'error'
} | null

export default function Home() {
  const [activeTab, setActiveTab] = useState<'scanner' | 'dashboard' | 'settings'>('scanner')
  const [items, setItems] = useState<Scan[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<Toast>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'complexity' | 'violations'>('date')
  const [userName, setUserName] = useState('Developer')
  const [highContrast, setHighContrast] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)

  useEffect(() => {
    const initialItems: Scan[] = [
      {
        id: '1',
        name: 'E-commerce Checkout Redesign',
        date: '2024-03-15',
        complexityScore: 8.4,
        status: 'critical',
        cssLines: 1247,
        fileSize: '48.2 KB',
        violations: [
          { type: 'z-index', severity: 'error', message: 'z-index: 9999 found without stacking context', line: 45 },
          { type: 'fixed-height', severity: 'error', message: 'Fixed height: 800px on .modal-container prevents responsive behavior', line: 128 },
          { type: 'breakpoint', severity: 'warning', message: 'Only 2 breakpoints defined (mobile/desktop only)', line: 0 }
        ]
      },
      {
        id: '2',
        name: 'Mobile Banking Interface',
        date: '2024-03-14',
        complexityScore: 6.2,
        status: 'warning',
        cssLines: 892,
        fileSize: '32.1 KB',
        violations: [
          { type: 'contrast', severity: 'warning', message: 'Text contrast ratio 2.1:1 fails WCAG AA', line: 234 },
          { type: 'animation', severity: 'warning', message: 'Animation duration 0.3s may violate prefers-reduced-motion', line: 445 }
        ]
      },
      {
        id: '3',
        name: 'Marketing Landing Page',
        date: '2024-03-13',
        complexityScore: 3.1,
        status: 'passed',
        cssLines: 412,
        fileSize: '15.8 KB',
        violations: []
      },
      {
        id: '4',
        name: 'Analytics Dashboard',
        date: '2024-03-12',
        complexityScore: 9.1,
        status: 'critical',
        cssLines: 2156,
        fileSize: '89.4 KB',
        violations: [
          { type: 'z-index', severity: 'error', message: '47 z-index declarations found, potential stacking war', line: 0 },
          { type: 'fixed-height', severity: 'error', message: 'Fixed height: 600px on .chart-container', line: 334 },
          { type: 'fixed-height', severity: 'error', message: 'Fixed width: 1200px on .wrapper', line: 12 },
          { type: 'breakpoint', severity: 'error', message: 'Impossible breakpoint at 387px', line: 556 }
        ]
      },
      {
        id: '5',
        name: 'Portfolio Site Template',
        date: '2024-03-11',
        complexityScore: 5.7,
        status: 'warning',
        cssLines: 678,
        fileSize: '26.3 KB',
        violations: [
          { type: 'z-index', severity: 'warning', message: 'Magic number z-index: 42', line: 89 },
          { type: 'breakpoint', severity: 'warning', message: 'Inconsistent breakpoint values (768px vs 769px)', line: 0 }
        ]
      },
      {
        id: '6',
        name: 'SaaS Onboarding Flow',
        date: '2024-03-10',
        complexityScore: 7.8,
        status: 'critical',
        cssLines: 1089,
        fileSize: '41.2 KB',
        violations: [
          { type: 'fixed-height', severity: 'error', message: 'Fixed height: 100vh on mobile causes overflow issues', line: 56 },
          { type: 'z-index', severity: 'error', message: 'z-index: 2147483647 (max int) detected', line: 223 },
          { type: 'animation', severity: 'warning', message: 'Infinite animation without pause control', line: 445 }
        ]
      },
      {
        id: '7',
        name: 'Blog Article Layout',
        date: '2024-03-09',
        complexityScore: 2.4,
        status: 'passed',
        cssLines: 234,
        fileSize: '8.9 KB',
        violations: []
      },
      {
        id: '8',
        name: 'Admin Control Panel',
        date: '2024-03-08',
        complexityScore: 8.9,
        status: 'critical',
        cssLines: 1834,
        fileSize: '72.5 KB',
        violations: [
          { type: 'z-index', severity: 'error', message: '!important used with z-index', line: 334 },
          { type: 'fixed-height', severity: 'error', message: 'Fixed height: 500px on .sidebar', line: 67 },
          { type: 'contrast', severity: 'error', message: 'Critical text contrast failure (1.2:1)', line: 892 }
        ]
      },
      {
        id: '9',
        name: 'Social Media Feed',
        date: '2024-03-07',
        complexityScore: 6.5,
        status: 'warning',
        cssLines: 756,
        fileSize: '29.4 KB',
        violations: [
          { type: 'breakpoint', severity: 'warning', message: 'Missing tablet breakpoint (only mobile/desktop)', line: 0 },
          { type: 'animation', severity: 'warning', message: 'Heavy box-shadow animation may cause repaint', line: 334 }
        ]
      },
      {
        id: '10',
        name: 'Navigation Component',
        date: '2024-03-06',
        complexityScore: 4.2,
        status: 'warning',
        cssLines: 345,
        fileSize: '13.2 KB',
        violations: [
          { type: 'z-index', severity: 'warning', message: 'Inconsistent z-index scale (5, 10, 100, 999)', line: 0 }
        ]
      },
      {
        id: '11',
        name: 'E-commerce Product Grid',
        date: '2024-03-05',
        complexityScore: 7.3,
        status: 'critical',
        cssLines: 923,
        fileSize: '35.6 KB',
        violations: [
          { type: 'fixed-height', severity: 'error', message: 'Fixed height: 400px on product cards truncates content', line: 156 },
          { type: 'breakpoint', severity: 'error', message: 'Breakpoint at 1440px excludes standard laptops', line: 289 }
        ]
      },
      {
        id: '12',
        name: 'Documentation Site',
        date: '2024-03-04',
        complexityScore: 3.8,
        status: 'passed',
        cssLines: 489,
        fileSize: '18.7 KB',
        violations: []
      }
    ]
    
    const saved = localStorage.getItem('webreality-scans')
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch {
        setItems(initialItems)
      }
    } else {
      setItems(initialItems)
    }
    
    const savedName = localStorage.getItem('webreality-username')
    if (savedName) setUserName(savedName)
    
    setTimeout(() => setLoading(false), 300)
  }, [])

  useEffect(() => {
    localStorage.setItem('webreality-scans', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    localStorage.setItem('webreality-username', userName)
  }, [userName])

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const handleAnalyze = (css: string, fileName: string) => {
    setAnalyzing(true)
    
    const violations = analyzeCSSContent(css)
    const newScan: Scan = {
      id: Date.now().toString(),
      name: fileName.replace('.css', '') || `Scan ${items.length + 1}`,
      date: new Date().toISOString().split('T')[0],
      complexityScore: calculateComplexity(violations, css.split('\n').length),
      status: violations.length > 5 ? 'critical' : violations.length > 0 ? 'warning' : 'passed',
      cssLines: css.split('\n').length,
      fileSize: `${(css.length / 1024).toFixed(1)} KB`,
      violations
    }
    
    setTimeout(() => {
      setItems(prev => [newScan, ...prev])
      setAnalyzing(false)
      setToast({ message: 'Analysis complete', type: 'success' })
    }, 800)
  }

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id))
    setToast({ message: 'Scan deleted', type: 'success' })
  }

  const handleExport = () => {
    const data = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const handleClearAll = () => {
    if (confirm('Delete all scans?')) {
      setItems([])
      setToast({ message: 'All scans cleared', type: 'success' })
    }
  }

  const filteredItems = items
    .filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'complexity') return b.complexityScore - a.complexityScore
      return b.violations.length - a.violations.length
    })

  const totalScans = items.length
  const passedScans = items.filter(i => i.status === 'passed').length
  const criticalScans = items.filter(i => i.status === 'critical').length
  const avgComplexity = items.length ? (items.reduce((acc, i) => acc + i.complexityScore, 0) / items.length).toFixed(1) : '0.0'
  const passRate = items.length ? Math.round((passedScans / items.length) * 100) : 0

  const violationsByType = items.reduce((acc, scan) => {
    scan.violations.forEach(v => {
      acc[v.type] = (acc[v.type] || 0) + 1
    })
    return acc
  }, {} as Record<string, number>)

  if (loading) {
    return (
      <div className="min-h-screen bg-terminal-bg flex items-center justify-center">
        <div className="space-y-4 text-center">
          <div className="w-8 h-8 border-2 border-terminal-accent/30 border-t-terminal-accent rounded-full animate-spin mx-auto" />
          <p className="text-terminal-text-secondary text-sm">Loading WebRealityCheck...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-terminal-bg">
      <nav className="sticky top-0 z-50 bg-terminal-bg/95 backdrop-blur border-b border-terminal-border">
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-terminal-accent" />
            <span className="font-semibold text-terminal-text">WebRealityCheck</span>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('scanner')}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2",
                activeTab === 'scanner' 
                  ? "bg-terminal-accent/10 text-terminal-accent" 
                  : "text-terminal-text-secondary hover:text-terminal-text hover:bg-terminal-card"
              )}
            >
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">Scanner</span>
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2",
                activeTab === 'dashboard' 
                  ? "bg-terminal-accent/10 text-terminal-accent" 
                  : "text-terminal-text-secondary hover:text-terminal-text hover:bg-terminal-card"
              )}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2",
                activeTab === 'settings' 
                  ? "bg-terminal-accent/10 text-terminal-accent" 
                  : "text-terminal-text-secondary hover:text-terminal-text hover:bg-terminal-card"
              )}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'scanner' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
            <div className="space-y-6">
              <div className="bg-terminal-card border border-terminal-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-terminal-text mb-1">CSS Constraint Scanner</h2>
                <p className="text-sm text-terminal-text-secondary mb-6">
                  Paste CSS or upload files to detect z-index wars, fixed heights, and impossible breakpoints.
                </p>
                <Scanner onAnalyze={handleAnalyze} analyzing={analyzing} />
              </div>
              
              <div className="bg-terminal-card border border-terminal-border rounded-lg p-6">
                <BreakpointSimulator />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-terminal-text-secondary" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search scans..."
                    className="w-full h-9 pl-9 pr-4 bg-terminal-card border border-terminal-border rounded-md text-sm text-terminal-text placeholder:text-terminal-text-tertiary focus:border-terminal-accent focus:outline-none"
                  />
                </div>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="h-9 pl-3 pr-8 bg-terminal-card border border-terminal-border rounded-md text-sm text-terminal-text focus:border-terminal-accent focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="complexity">Sort by Complexity</option>
                    <option value="violations">Sort by Violations</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-terminal-text-secondary pointer-events-none" />
                </div>
              </div>

              {filteredItems.length === 0 ? (
                <div className="bg-terminal-card border border-terminal-border rounded-lg p-12 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-terminal-bg flex items-center justify-center">
                    <FileCode className="w-6 h-6 text-terminal-text-secondary" />
                  </div>
                  <h3 className="text-terminal-text font-medium mb-1">No scans yet</h3>
                  <p className="text-sm text-terminal-text-secondary">Upload a CSS file to run your first reality check</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredItems.map(scan => (
                    <ScanCard key={scan.id} scan={scan} onDelete={handleDelete} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-terminal-card border border-terminal-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-terminal-text-secondary">Total Scans</span>
                  <Activity className="w-4 h-4 text-terminal-accent" />
                </div>
                <div className="text-2xl font-bold text-terminal-text">{totalScans}</div>
              </div>
              <div className="bg-terminal-card border border-terminal-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-terminal-text-secondary">Pass Rate</span>
                  <CheckCircle className="w-4 h-4 text-terminal-success" />
                </div>
                <div className="text-2xl font-bold text-terminal-text">{passRate}%</div>
              </div>
              <div className="bg-terminal-card border border-terminal-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-terminal-text-secondary">Critical Issues</span>
                  <XCircle className="w-4 h-4 text-terminal-error" />
                </div>
                <div className="text-2xl font-bold text-terminal-text">{criticalScans}</div>
              </div>
              <div className="bg-terminal-card border border-terminal-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-terminal-text-secondary">Avg Complexity</span>
                  <AlertTriangle className="w-4 h-4 text-terminal-warning" />
                </div>
                <div className="text-2xl font-bold text-terminal-text">{avgComplexity}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-terminal-card border border-terminal-border rounded-lg p-6">
                <h3 className="font-semibold text-terminal-text mb-4">Violations by Category</h3>
                <div className="space-y-3">
                  {Object.entries(violationsByType).length === 0 ? (
                    <p className="text-terminal-text-secondary text-sm">No violations recorded</p>
                  ) : (
                    Object.entries(violationsByType).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between">
                        <span className="text-sm text-terminal-text capitalize">{type.replace('-', ' ')}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-terminal-bg rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-terminal-accent rounded-full"
                              style={{ width: `${Math.min(100, (count / Math.max(...Object.values(violationsByType))) * 100)}%` }}
                            />
                          </div>
                          <span className="text-sm font-mono text-terminal-text w-8 text-right">{count}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="bg-terminal-card border border-terminal-border rounded-lg p-6">
                <h3 className="font-semibold text-terminal-text mb-4">Recent Activity</h3>
                <div className="space-y-2">
                  {items.slice(0, 5).map(scan => (
                    <div key={scan.id} className="flex items-center justify-between py-2 border-b border-terminal-border last:border-0">
                      <div>
                        <p className="text-sm text-terminal-text font-medium">{scan.name}</p>
                        <p className="text-xs text-terminal-text-secondary">{scan.date}</p>
                      </div>
                      <span className={cn(
                        "text-xs px-2 py-1 rounded-full",
                        scan.status === 'passed' && "bg-terminal-success/20 text-terminal-success",
                        scan.status === 'warning' && "bg-terminal-warning/20 text-terminal-warning",
                        scan.status === 'critical' && "bg-terminal-error/20 text-terminal-error"
                      )}>
                        {scan.complexityScore}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl animate-fade-in">
            <div className="bg-terminal-card border border-terminal-border rounded-lg p-6 space-y-6">
              <div>
                <h3 className="font-semibold text-terminal-text mb-4 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Profile Settings
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-terminal-text-secondary uppercase tracking-wider mb-2">
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="e.g., Sarah Chen"
                      className="w-full h-9 px-3 bg-terminal-bg border border-terminal-border rounded-md text-sm text-terminal-text focus:border-terminal-accent focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-terminal-border pt-6">
                <h3 className="font-semibold text-terminal-text mb-4 flex items-center gap-2">
                  <Monitor className="w-4 h-4" />
                  Appearance
                </h3>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm text-terminal-text">High Contrast Mode</p>
                    <p className="text-xs text-terminal-text-secondary">Increase contrast for better visibility</p>
                  </div>
                  <button
                    onClick={() => setHighContrast(!highContrast)}
                    className={cn(
                      "w-11 h-6 rounded-full transition-colors relative",
                      highContrast ? "bg-terminal-accent" : "bg-terminal-border"
                    )}
                  >
                    <span className={cn(
                      "absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform",
                      highContrast && "translate-x-5"
                    )} />
                  </button>
                </div>
              </div>

              <div className="border-t border-terminal-border pt-6">
                <h3 className="font-semibold text-terminal-text mb-4 flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Data Management
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={handleExport}
                    className="w-full py-2 px-4 bg-terminal-button hover:bg-terminal-button-hover text-white text-sm font-medium rounded-md border border-terminal-accent/30 transition-colors flex items-center justify-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    Export Data to Clipboard
                  </button>
                  <button
                    onClick={handleClearAll}
                    className="w-full py-2 px-4 bg-terminal-error/20 hover:bg-terminal-error/30 text-terminal-error text-sm font-medium rounded-md border border-terminal-error/30 transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear All Scans
                  </button>
                </div>
              </div>

              <div className="border-t border-terminal-border pt-6">
                <div className="bg-terminal-bg rounded p-4 text-sm text-terminal-text-secondary space-y-2">
                  <p className="flex items-center gap-2">
                    <Github className="w-4 h-4" />
                    <span>Inspired by community feedback from r/webdev</span>
                  </p>
                  <p className="text-xs">
                    Built to address the gap between UI design and web development constraints. 
                    Helping teams catch z-index wars, fixed height nightmares, and impossible breakpoints before they reach production.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <div className={cn(
          "fixed bottom-4 right-4 px-4 py-3 rounded-lg border shadow-lg animate-slide-up",
          toast.type === 'success' 
            ? "bg-terminal-card border-terminal-success text-terminal-success" 
            : "bg-terminal-card border-terminal-error text-terminal-error"
        )}>
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  )
}