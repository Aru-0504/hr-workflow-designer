import type { SimulationStep } from '@/types'

const STATUS_CONFIG = {
  pending: { bg: 'bg-gray-100', text: 'text-gray-500', dot: 'bg-gray-400', label: 'Pending' },
  running: { bg: 'bg-blue-50', text: 'text-blue-600', dot: 'bg-blue-500 animate-pulse-soft', label: 'Running' },
  success: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500', label: 'Success' },
  skipped: { bg: 'bg-yellow-50', text: 'text-yellow-600', dot: 'bg-yellow-400', label: 'Skipped' },
  error: { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500', label: 'Error' },
} as const

interface ExecutionLogProps {
  steps: SimulationStep[]
}

export function ExecutionLog({ steps }: ExecutionLogProps) {
  if (steps.length === 0) return null

  return (
    <div className="space-y-2">
      {steps.map((step, idx) => {
        const cfg = STATUS_CONFIG[step.status]
        return (
          <div
            key={step.nodeId}
            className={`rounded-lg border border-transparent p-3 ${cfg.bg} animate-fade-in`}
            style={{ animationDelay: `${idx * 60}ms` }}
          >
            <div className="flex items-start gap-2.5">
              {/* Step number + dot */}
              <div className="flex flex-col items-center gap-1 pt-0.5">
                <span className="text-[10px] font-mono text-muted w-4 text-center">
                  {step.stepIndex}
                </span>
                <div className={`h-2 w-2 rounded-full shrink-0 ${cfg.dot}`} />
                {idx < steps.length - 1 && (
                  <div className="w-px flex-1 bg-gray-200 min-h-[8px]" />
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-medium ${cfg.text}`}>
                    {step.message}
                  </span>
                  <span className="text-[10px] text-muted shrink-0">
                    {step.durationMs}ms
                  </span>
                </div>

                {/* Details */}
                {step.details && Object.keys(step.details).length > 0 && (
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                    {Object.entries(step.details)
                      .filter(([, v]) => v && v !== '—')
                      .map(([k, v]) => (
                        <span key={k} className="text-[10px] text-muted">
                          <span className="font-medium">{k}:</span> {v}
                        </span>
                      ))}
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[9px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded-full ${cfg.bg} ${cfg.text} border border-current/20`}
                  >
                    {cfg.label}
                  </span>
                  <span className="text-[10px] text-muted font-mono">
                    {new Date(step.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
