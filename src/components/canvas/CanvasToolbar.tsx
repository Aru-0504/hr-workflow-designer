import { useCallback, useRef } from 'react'
import { useReactFlow } from 'reactflow'
import { Button } from '@/components/ui/Button'
import { useWorkflowStore } from '@/hooks/useWorkflowStore'
import { useWorkflowValidation } from '@/hooks/useWorkflowValidation'
import { downloadJSON, parseWorkflowJSON, exportWorkflow } from '@/utils/exportUtils'

interface CanvasToolbarProps {
  onRunSimulation: () => void
}

export function CanvasToolbar({ onRunSimulation }: CanvasToolbarProps) {
  const { fitView, zoomIn, zoomOut } = useReactFlow()
  const nodes = useWorkflowStore((s) => s.nodes)
  const edges = useWorkflowStore((s) => s.edges)
  const workflowName = useWorkflowStore((s) => s.workflowName)
  const setWorkflowName = useWorkflowStore((s) => s.setWorkflowName)
  const clearWorkflow = useWorkflowStore((s) => s.clearWorkflow)
  const loadWorkflow = useWorkflowStore((s) => s.loadWorkflow)
  const { hasErrors } = useWorkflowValidation()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleExport = useCallback(() => {
    const graph = exportWorkflow(nodes, edges, workflowName)
    downloadJSON(graph, `${workflowName.replace(/\s+/g, '-').toLowerCase()}.json`)
  }, [nodes, edges, workflowName])

  const handleImport = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const graph = parseWorkflowJSON(ev.target?.result as string)
      if (graph) {
        loadWorkflow(graph.nodes, graph.edges)
        setWorkflowName(graph.name)
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }, [loadWorkflow, setWorkflowName])

  return (
    <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-border shadow-toolbar">
      {/* Left: logo + name */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-accent flex items-center justify-center">
            <svg viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="2" width="14" height="14">
              <circle cx="3" cy="8" r="1.5" fill="white" />
              <circle cx="13" cy="4" r="1.5" fill="white" />
              <circle cx="13" cy="12" r="1.5" fill="white" />
              <path d="M4.5 7.5L11.5 4.5M4.5 8.5L11.5 11.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-primary">HR Flow</span>
        </div>

        <div className="w-px h-4 bg-border" />

        <input
          value={workflowName}
          onChange={(e) => setWorkflowName(e.target.value)}
          className="text-sm font-medium text-primary bg-transparent border-b border-transparent hover:border-border focus:border-accent focus:outline-none transition-colors px-0.5 w-48"
          placeholder="Workflow name"
        />
      </div>

      {/* Centre: zoom controls */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={() => zoomOut()}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
            <path d="M3 8h10" strokeLinecap="round" />
          </svg>
        </Button>
        <Button variant="ghost" size="sm" onClick={() => fitView({ padding: 0.2 })}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" width="12" height="12">
            <path d="M2 5V3h3M11 3h3v2M2 11v2h3M14 11v2h-3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Button>
        <Button variant="ghost" size="sm" onClick={() => zoomIn()}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
            <path d="M8 3v10M3 8h10" strokeLinecap="round" />
          </svg>
        </Button>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" width="12" height="12">
            <path d="M3 10v3h10v-3M8 2v8M5 5l3-3 3 3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Import
        </Button>
        <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImport} />

        <Button variant="ghost" size="sm" onClick={handleExport} disabled={nodes.length === 0}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" width="12" height="12">
            <path d="M3 10v3h10v-3M8 10V2M5 5l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Export
        </Button>

        <Button variant="ghost" size="sm" onClick={clearWorkflow}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" width="12" height="12">
            <path d="M3 4h10M6 4V3h4v1M5 4l.5 9h5L11 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Clear
        </Button>

        <div className="w-px h-4 bg-border" />

        <Button
          variant="primary"
          size="sm"
          onClick={onRunSimulation}
          disabled={nodes.length === 0 || hasErrors}
          title={hasErrors ? 'Fix validation errors before running' : 'Run simulation'}
        >
          <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12">
            <path d="M3 2.5l10 5.5-10 5.5V2.5z" />
          </svg>
          Run Workflow
        </Button>
      </div>
    </div>
  )
}
