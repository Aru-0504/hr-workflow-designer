import { useWorkflowStore } from '@/hooks/useWorkflowStore'
import { NODE_COLORS } from '@/constants/nodeColors'
import { NODE_LABELS } from '@/constants/nodeDefaults'
import type { AnyNodeData, NodeType } from '@/types'
import {
  StartNodeForm,
  TaskNodeForm,
  ApprovalNodeForm,
  AutomatedNodeForm,
  EndNodeForm,
} from './NodeForms'

export function NodeFormPanel() {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId)
  const getSelectedNode = useWorkflowStore((s) => s.getSelectedNode)
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData)
  const selectNode = useWorkflowStore((s) => s.selectNode)
  const deleteNode = useWorkflowStore((s) => s.deleteNode)

  const node = getSelectedNode()

  if (!node || !selectedNodeId) {
    return (
      <aside className="w-72 shrink-0 bg-white border-l border-border flex flex-col items-center justify-center text-center p-8 gap-3">
        <div className="h-12 w-12 rounded-xl bg-canvas flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22" className="text-muted">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium text-secondary">No node selected</p>
          <p className="text-xs text-muted mt-1">Click a node on the canvas to configure it</p>
        </div>
      </aside>
    )
  }

  const { data } = node
  const type = data.type as NodeType
  const colors = NODE_COLORS[type]

  const handleChange = (patch: Partial<AnyNodeData>) => {
    updateNodeData(selectedNodeId, patch)
  }

  return (
    <aside className="w-72 shrink-0 bg-white border-l border-border flex flex-col animate-slide-in">
      {/* Panel header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b border-border"
        style={{ background: colors.softBg }}
      >
        <div className="flex items-center gap-2">
          <span
            className="h-6 w-6 rounded-md flex items-center justify-center text-white text-[10px] font-bold"
            style={{ background: colors.bg }}
          >
            {NODE_LABELS[type][0]}
          </span>
          <div>
            <p className="text-xs font-semibold" style={{ color: colors.text }}>
              {NODE_LABELS[type]} Node
            </p>
            <p className="text-[10px] text-muted font-mono">{selectedNodeId}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => { deleteNode(selectedNodeId) }}
            className="h-6 w-6 rounded-md flex items-center justify-center text-muted hover:text-red-500 hover:bg-red-50 transition-colors"
            title="Delete node"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" width="12" height="12">
              <path d="M3 4h10M6 4V3h4v1M5 4l.5 9h5L11 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={() => selectNode(null)}
            className="h-6 w-6 rounded-md flex items-center justify-center text-muted hover:text-primary hover:bg-gray-100 transition-colors"
            title="Close panel"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
              <path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Scrollable form body */}
      <div className="flex-1 overflow-y-auto p-4">
        {data.type === 'start' && (
          <StartNodeForm data={data} onChange={handleChange} />
        )}
        {data.type === 'task' && (
          <TaskNodeForm data={data} onChange={handleChange} />
        )}
        {data.type === 'approval' && (
          <ApprovalNodeForm data={data} onChange={handleChange} />
        )}
        {data.type === 'automated' && (
          <AutomatedNodeForm data={data} onChange={handleChange} />
        )}
        {data.type === 'end' && (
          <EndNodeForm data={data} onChange={handleChange} />
        )}
      </div>
    </aside>
  )
}
