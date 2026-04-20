import { useCallback, useRef } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  type ReactFlowInstance,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { useWorkflowStore } from '@/hooks/useWorkflowStore'
import { nodeTypes } from '@/components/nodes/nodeRegistry'
import { edgeTypes } from './CustomEdge'
import type { NodeType } from '@/types'

export function WorkflowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const reactFlowInstance = useRef<ReactFlowInstance | null>(null)

  const nodes = useWorkflowStore((s) => s.nodes)
  const edges = useWorkflowStore((s) => s.edges)
  const onNodesChange = useWorkflowStore((s) => s.onNodesChange)
  const onEdgesChange = useWorkflowStore((s) => s.onEdgesChange)
  const onConnect = useWorkflowStore((s) => s.onConnect)
  const addNode = useWorkflowStore((s) => s.addNode)
  const selectNode = useWorkflowStore((s) => s.selectNode)

  const onInit = useCallback((instance: ReactFlowInstance) => {
    reactFlowInstance.current = instance
  }, [])

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const type = e.dataTransfer.getData('application/reactflow-type') as NodeType
      if (!type || !reactFlowWrapper.current || !reactFlowInstance.current) return

      const bounds = reactFlowWrapper.current.getBoundingClientRect()
      const position = reactFlowInstance.current.project({
        x: e.clientX - bounds.left - 110,
        y: e.clientY - bounds.top - 40,
      })

      addNode(type, position)
    },
    [addNode],
  )

  return (
    <div ref={reactFlowWrapper} className="flex-1 h-full relative">
      {/* SVG arrow marker defs */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <marker id="arrow-default" viewBox="0 0 10 10" refX="8" refY="5"
            markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#C8C3BA" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round" />
          </marker>
          <marker id="arrow-selected" viewBox="0 0 10 10" refX="8" refY="5"
            markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#DC4F3A" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>
      </svg>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={onInit}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onPaneClick={() => selectNode(null)}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        defaultEdgeOptions={{
          type: 'custom',
          style: { stroke: '#C8C3BA', strokeWidth: 2 },
        }}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        deleteKeyCode="Delete"
        multiSelectionKeyCode="Shift"
        className="bg-canvas"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          color="#C8C3BA"
          gap={24}
          size={1}
          style={{ opacity: 0.5 }}
        />
        <Controls
          className="!border-border !shadow-toolbar !rounded-lg overflow-hidden"
          showInteractive={false}
        />
        <MiniMap
          className="!border-border !rounded-lg overflow-hidden !shadow-toolbar"
          nodeColor={(node) => {
            const typeColors: Record<string, string> = {
              start: '#22C55E', task: '#3B82F6',
              approval: '#F59E0B', automated: '#8B5CF6', end: '#EF4444',
            }
            return typeColors[node.data?.type as string] ?? '#C8C3BA'
          }}
          maskColor="rgba(240,238,233,0.7)"
        />
      </ReactFlow>

      {/* Empty state */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-2">
            <div className="h-16 w-16 rounded-2xl bg-white border border-border shadow-node mx-auto flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28" className="text-muted">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-sm font-medium text-secondary">Drop nodes here to begin</p>
            <p className="text-xs text-muted">Drag from the sidebar to build your workflow</p>
          </div>
        </div>
      )}
    </div>
  )
}
