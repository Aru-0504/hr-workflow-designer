import type { ValidationIssue } from '@/types'

interface ValidationBannerProps {
  issues: ValidationIssue[]
}

export function ValidationBanner({ issues }: ValidationBannerProps) {
  if (issues.length === 0) return null

  const errors = issues.filter((i) => i.severity === 'error')
  const warnings = issues.filter((i) => i.severity === 'warning')

  return (
    <div className="space-y-1.5">
      {errors.map((issue) => (
        <div
          key={issue.id}
          className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
            width="13" height="13" className="text-red-500 shrink-0 mt-0.5">
            <circle cx="8" cy="8" r="6" />
            <path d="M8 5v3M8 11h.01" strokeLinecap="round" />
          </svg>
          <p className="text-xs text-red-700">{issue.message}</p>
        </div>
      ))}
      {warnings.map((issue) => (
        <div
          key={issue.id}
          className="flex items-start gap-2 rounded-lg bg-yellow-50 border border-yellow-200 px-3 py-2"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
            width="13" height="13" className="text-yellow-600 shrink-0 mt-0.5">
            <path d="M8 2L14 13H2L8 2z" strokeLinejoin="round" />
            <path d="M8 7v2M8 11h.01" strokeLinecap="round" />
          </svg>
          <p className="text-xs text-yellow-700">{issue.message}</p>
        </div>
      ))}
    </div>
  )
}
