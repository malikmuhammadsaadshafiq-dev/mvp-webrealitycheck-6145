'use client'

import { useState, useRef } from 'react'
import { Upload, FileCode, AlertCircle, CheckCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ScannerProps {
  onAnalyze: (css: string, fileName: string) => void
  analyzing: boolean
}

export function Scanner({ onAnalyze, analyzing }: ScannerProps) {
  const [cssInput, setCssInput] = useState('')
  const [fileName, setFileName] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    if (file.size > 1024 * 1024) {
      setError('File size must be less than 1MB')
      return
    }
    
    const reader = new FileReader()
    reader.onload = (evt) => {
      const text = evt.target?.result as string
      setCssInput(text)
      setFileName(file.name)
      setError('')
    }
    reader.onerror = () => {
      setError('Failed to read file')
    }
    reader.readAsText(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    const file = e.dataTransfer.files?.[0]
    if (file && (file.name.endsWith('.css') || file.type === 'text/css')) {
      handleFile(file)
    } else if (file) {
      setError('Please upload a CSS file')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!cssInput.trim()) {
      setError('Please enter CSS code or upload a file')
      return
    }
    setError('')
    onAnalyze(cssInput, fileName)
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          className={cn(
            "relative border-2 border-dashed rounded-lg p-8 transition-colors",
            dragActive ? "border-terminal-accent bg-terminal-accent/10" : "border-terminal-border bg-terminal-card"
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".css,text/css"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="hidden"
          />
          
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <div className="w-12 h-12 rounded-full bg-terminal-button/20 flex items-center justify-center">
                <Upload className="w-6 h-6 text-terminal-accent" />
              </div>
            </div>
            <div>
              <p className="text-terminal-text font-medium">
                Drop CSS file here or click to browse
              </p>
              <p className="text-terminal-text-secondary text-sm mt-1">
                Supports .css files up to 1MB
              </p>
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-terminal-accent hover:text-terminal-accent-hover text-sm font-medium"
            >
              Select File
            </button>
          </div>
        </div>

        <div className="relative">
          <label className="block text-xs font-medium text-terminal-text-secondary uppercase tracking-wider mb-2">
            Or paste CSS directly
          </label>
          <textarea
            value={cssInput}
            onChange={(e) => setCssInput(e.target.value)}
            placeholder="/* Paste your CSS here */\n.container {\n  display: flex;\n  height: 800px;\n  z-index: 9999;\n}"
            className="w-full h-64 bg-terminal-bg border border-terminal-border rounded-md p-4 text-sm font-mono text-terminal-text placeholder:text-terminal-text-tertiary resize-none focus:border-terminal-accent focus:outline-none transition-colors"
            spellCheck={false}
          />
          {fileName && (
            <div className="absolute top-8 right-2 flex items-center gap-2 bg-terminal-raised px-2 py-1 rounded text-xs border border-terminal-border">
              <FileCode className="w-3 h-3 text-terminal-accent" />
              <span className="text-terminal-text-secondary">{fileName}</span>
              <button
                type="button"
                onClick={() => { setFileName(''); setCssInput(''); }}
                className="hover:text-terminal-error"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="flex items-center gap-2 text-terminal-error text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={analyzing || !cssInput.trim()}
          className="w-full py-2 px-4 bg-terminal-button hover:bg-terminal-button-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-md border border-terminal-accent/30 transition-colors flex items-center justify-center gap-2"
        >
          {analyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Analyzing Constraints...</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4" />
              <span>Run Reality Check</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}