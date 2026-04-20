import { useEffect } from 'react'
import { useSimulation } from '@/hooks/useSimulation'
import { useWorkflowValidation } from '@/hooks/useWorkflowValidation'
import { useWorkflowStore } from '@/hooks/useWorkflowStore'
import { Button } from '@/components/ui/Button'
import { ExecutionLog } from './ExecutionLog'
import { ValidationBanner } from './ValidationBanner'

interface SimulationPanelProps {
  open: boolean
  onClose: () => void
}

export function SimulationPanel({ open, onClose }: SimulationPanelProps) {
  const { result, running, error, run, reset } = useSimulation()
  const { issues, hasErrors } = useWorkflowValidation()
  const workflowName = useWorkflowStore((s) => s.workflowName)
  const nodes = useWorkflowStore((s) => s.nodes)
  const edges = useWorkflowStore((s) => s.edges)

  // Reset when reopened
  useEffect(() => {
    if (open) reset()
  }, [open, reset])

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-primary/30 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-panel w-full max-w-lg max-h-[85vh] flex flex-col animate-slide-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-accent flex items-center justify-center">
              <svg viewBox="0 0 16 16" fill="white" width="13" height="13">
                <path d="M3 2.5l10 5.5-10 5.5V2.5z" />
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-primary">Workflow Sandbox</h2>
              <p className="text-[10px] text-muted">{workflowName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-7 w-7 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-gray-100 transition-colors"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
              <path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Stats bar */}
        <div className="flex items-center gap-4 px-5 py-2.5 bg-canvas border-b border-border shrink-0">
          <Stat label="Nodes" value={nodes.length} />
          <div className="w-px h-4 bg-border" />
          <Stat label="Edges" value={edges.length} />
          <div className="w-px h-4 bg-border" />
          <Stat
            label="Status"
            value={result ? (result.success ? 'Passed' : 'Failed') : 'Ready'}
            color={result ? (result.success ? 'text-green-600' : 'text-red-600') : 'text-muted'}
          />
          {result && (
            <>
              <div className="w-px h-4 bg-border" />
              <Stat label="Steps" value={result.totalSteps} />
            </>
          )}
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Validation issues */}
          {issues.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                Validation
              </h3>
              <ValidationBanner issues={issues} />
            </div>
          )}

          {/* Workflow JSON preview */}
          <details className="group">
            <summary className="flex items-center gap-1.5 cursor-pointer text-[10px] font-semibold uppercase tracking-widest text-muted hover:text-secondary list-none">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
                width="10" height="10"
                className="transition-transform group-open:rotate-90">
                <path d="M5 3l6 5-6 5V3z" strokeLinejoin="round" />
              </svg>
              Workflow JSON
            </summary>
            <div className="mt-2 rounded-lg bg-gray-950 p-3 overflow-x-auto max-h-40">
              <pre className="text-[10px] font-mono text-green-400 whitespace-pre-wrap">
                {JSON.stringify({ nodes: nodes.map((n) => ({ id: n.id, type: n.data.type, data: n.data })), edges: edges.map((e) => ({ source: e.source, target: e.target })) }, null, 2)}
              </pre>
            </div>
          </details>

          {/* Error */}
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2">
              <p className="text-xs text-red-700">{error}</p>
            </div>
          )}

          {/* Result summary */}
          {result && (
            <div className={`rounded-lg px-3 py-2.5 border ${result.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
              <p className={`text-xs font-medium ${result.success ? 'text-green-700' : 'text-red-700'}`}>
                {result.summary}
              </p>
              <p className="text-[10px] text-muted mt-0.5">
                Executed at {new Date(result.executedAt).toLocaleTimeString()}
              </p>
            </div>
          )}

          {/* Execution log */}
          {result && result.steps.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                Execution Log
              </h3>
              <ExecutionLog steps={result.steps} />
            </div>
          )}

          {/* Empty / idle state */}
          {!result && !running && !error && (
            <div className="text-center py-8 space-y-2">
              <div className="h-12 w-12 rounded-xl bg-canvas border border-border mx-auto flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                  width="22" height="22" className="text-muted">
                  <path d="M5 3l14 9-14 9V3z" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-sm font-medium text-secondary">Ready to simulate</p>
              <p className="text-xs text-muted">
                {hasErrors
                  ? 'Fix validation errors above before running'
                  : 'Click Run to execute this workflow step-by-step'}
              </p>
            </div>
          )}

          {/* Running state */}
          {running && (
            <div className="text-center py-8 space-y-3">
              <div className="h-12 w-12 rounded-xl bg-accent/10 border border-accent/20 mx-auto flex items-center justify-center">
                <span className="h-5 w-5 rounded-full border-2 border-accent border-t-transparent animate-spin" />
              </div>
              <p className="text-sm font-medium text-secondary">Simulating workflow…</p>
              <p className="text-xs text-muted">Traversing graph and executing steps</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-border bg-canvas shrink-0">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
          <div className="flex items-center gap-2">
            {result && (
              <Button variant="secondary" size="sm" onClick={reset}>
                Reset
              </Button>
            )}
            <Button
              variant="primary"
              size="sm"
              loading={running}
              disabled={hasErrors || nodes.length === 0}
              onClick={run}
            >
              <svg viewBox="0 0 16 16" fill="currentColor" width="11" height="11">
                <path d="M3 2.5l10 5.5-10 5.5V2.5z" />
              </svg>
              {running ? 'Running…' : 'Run Simulation'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  color = 'text-primary',
}: {
  label: string
  value: string | number
  color?: string
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] text-muted">{label}</span>
      <span className={`text-xs font-semibold ${color}`}>{value}</span>
    </div>
  )
}
