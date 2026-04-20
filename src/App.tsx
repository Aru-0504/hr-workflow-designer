import { useState, useCallback } from 'react'
import { ReactFlowProvider } from 'reactflow'
import { WorkflowCanvas } from '@/components/canvas/WorkflowCanvas'
import { NodeSidebar } from '@/components/canvas/NodeSidebar'
import { CanvasToolbar } from '@/components/canvas/CanvasToolbar'
import { NodeFormPanel } from '@/components/forms/NodeFormPanel'
import { SimulationPanel } from '@/components/panel/SimulationPanel'
import { ValidationBanner } from '@/components/panel/ValidationBanner'
import { useWorkflowValidation } from '@/hooks/useWorkflowValidation'

function AppInner() {
  const [simOpen, setSimOpen] = useState(false)
  const { issues } = useWorkflowValidation()

  const openSim = useCallback(() => setSimOpen(true), [])
  const closeSim = useCallback(() => setSimOpen(false), [])

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Top toolbar */}
      <CanvasToolbar onRunSimulation={openSim} />

      {/* Validation banner */}
      {issues.length > 0 && (
        <div className="px-4 py-2 bg-white border-b border-border space-y-1">
          <ValidationBanner issues={issues} />
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        <NodeSidebar />
        <WorkflowCanvas />
        <NodeFormPanel />
      </div>

      {/* Simulation modal */}
      <SimulationPanel open={simOpen} onClose={closeSim} />
    </div>
  )
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppInner />
    </ReactFlowProvider>
  )
}
