import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateComplexity(violations: any[], cssLines: number): number {
  const baseScore = Math.min(cssLines / 100, 10)
  const violationPenalty = violations.length * 0.8
  const criticalCount = violations.filter((v: any) => v.severity === 'error').length
  const criticalPenalty = criticalCount * 1.5
  
  const score = Math.min(10, Math.max(1, baseScore + violationPenalty + criticalPenalty))
  return Math.round(score * 10) / 10
}

export function analyzeCSSContent(css: string): any[] {
  const violations = []
  const lines = css.split('\n')
  
  lines.forEach((line, index) => {
    if (line.includes('z-index: 9999') || line.includes('z-index: 2147483647')) {
      violations.push({
        type: 'z-index',
        severity: 'error',
        message: `Excessive z-index value detected`,
        line: index + 1
      })
    }
    if (line.includes('z-index:') && line.includes('!important')) {
      violations.push({
        type: 'z-index',
        severity: 'error',
        message: '!important used with z-index creates maintenance nightmares',
        line: index + 1
      })
    }
    if (line.includes('height:') && (line.includes('px') || line.includes('vh'))) {
      const match = line.match(/height:\s*(\d+(?:px|vh))/)
      if (match && (match[1].includes('px') && parseInt(match[1]) > 500) || match[1].includes('vh')) {
        violations.push({
          type: 'fixed-height',
          severity: 'error',
          message: `Fixed height ${match[1]} prevents responsive behavior`,
          line: index + 1
        })
      }
    }
    if (line.includes('width:') && line.includes('px') && !line.includes('max-width') && !line.includes('min-width')) {
      const match = line.match(/width:\s*(\d+px)/)
      if (match && parseInt(match[1]) > 300) {
        violations.push({
          type: 'fixed-height',
          severity: 'warning',
          message: `Fixed width ${match[1]} may break on smaller screens`,
          line: index + 1
        })
      }
    }
    if (line.includes('animation:') && line.includes('infinite')) {
      violations.push({
        type: 'animation',
        severity: 'warning',
        message: 'Infinite animation without pause control violates accessibility',
        line: index + 1
      })
    }
  })
  
  const zIndexCount = (css.match(/z-index/g) || []).length
  if (zIndexCount > 10) {
    violations.push({
      type: 'z-index',
      severity: 'error',
      message: `${zIndexCount} z-index declarations found - potential stacking context war`,
      line: 0
    })
  }
  
  const breakpointMatches = css.match(/@media.*\(.*px\)/g)
  if (breakpointMatches) {
    const breakpoints = breakpointMatches.map(m => {
      const match = m.match(/(\d+)px/)
      return match ? parseInt(match[1]) : 0
    })
    const hasStandardBreakpoints = breakpoints.some(b => b === 768 || b === 1024 || b === 640)
    if (!hasStandardBreakpoints && breakpoints.length > 0) {
      violations.push({
        type: 'breakpoint',
        severity: 'warning',
        message: 'Non-standard breakpoints detected (missing 640px/768px/1024px)',
        line: 0
      })
    }
    if (breakpoints.length < 3 && css.length > 1000) {
      violations.push({
        type: 'breakpoint',
        severity: 'warning',
        message: `Only ${breakpoints.length} breakpoints defined for complex layout`,
        line: 0
      })
    }
  }
  
  return violations
}