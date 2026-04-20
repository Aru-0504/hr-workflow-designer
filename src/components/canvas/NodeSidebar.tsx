import type { NodeType } from '@/types'
import { NODE_LABELS, NODE_DESCRIPTIONS } from '@/constants/nodeDefaults'
import { NODE_COLORS } from '@/constants/nodeColors'

const NODE_ORDER: NodeType[] = ['start', 'task', 'approval', 'automated', 'end']

interface NodePaletteItemProps {
  type: NodeType
}

function NodePaletteItem({ type }: NodePaletteItemProps) {
  const colors = NODE_COLORS[type]
  const label = NODE_LABELS[type]
  const desc = NODE_DESCRIPTIONS[type]

  const onDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('application/reactflow-type', type)
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="flex items-center gap-2.5 p-2.5 rounded-lg border border-border bg-white cursor-grab active:cursor-grabbing hover:border-border-strong hover:shadow-sm transition-all select-none group"
    >
      <span
        className="flex items-center justify-center h-7 w-7 rounded-md text-white text-xs shrink-0 transition-transform group-active:scale-95"
        style={{ background: colors.bg }}
      >
        {label[0]}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-primary truncate">{label}</p>
        <p className="text-[10px] text-muted truncate">{desc}</p>
      </div>
      <svg
        viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"
        width="12" height="12"
        className="text-muted shrink-0 ml-auto"
      >
        <circle cx="5" cy="4" r="1" fill="currentColor" />
        <circle cx="5" cy="8" r="1" fill="currentColor" />
        <circle cx="5" cy="12" r="1" fill="currentColor" />
        <circle cx="9" cy="4" r="1" fill="currentColor" />
        <circle cx="9" cy="8" r="1" fill="currentColor" />
        <circle cx="9" cy="12" r="1" fill="currentColor" />
      </svg>
    </div>
  )
}

export function NodeSidebar() {
  return (
    <aside className="w-56 shrink-0 bg-white border-r border-border flex flex-col">
      <div className="px-4 py-3 border-b border-border">
        <p className="text-xs font-semibold text-primary">Node Palette</p>
        <p className="text-[10px] text-muted mt-0.5">Drag nodes onto the canvas</p>
      </div>

      <div className="flex-1 p-3 space-y-1.5 overflow-y-auto">
        {NODE_ORDER.map((type) => (
          <NodePaletteItem key={type} type={type} />
        ))}
      </div>

      <div className="p-3 border-t border-border bg-canvas/50">
        <p className="text-[10px] text-muted leading-relaxed">
          Drag a node onto the canvas, then connect nodes by dragging from the bottom handle to the top handle of the next node.
        </p>
      </div>
    </aside>
  )
}
