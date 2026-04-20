import { type ReactNode } from 'react'
import { Handle, Position } from 'reactflow'
import type { NodeType } from '@/types'
import { NODE_COLORS } from '@/constants/nodeColors'
import { useWorkflowStore } from '@/hooks/useWorkflowStore'

interface BaseNodeProps {
  id: string
  type: NodeType
  selected?: boolean
  children: ReactNode
  showSourceHandle?: boolean
  showTargetHandle?: boolean
  icon: ReactNode
  title: string
  subtitle?: string
}

export function BaseNode({
  id,
  type,
  selected,
  children,
  showSourceHandle = true,
  showTargetHandle = true,
  icon,
  title,
  subtitle,
}: BaseNodeProps) {
  const colors = NODE_COLORS[type]
  const selectNode = useWorkflowStore((s) => s.selectNode)
  const deleteNode = useWorkflowStore((s) => s.deleteNode)

  return (
    <div
      className="relative group"
      style={{ minWidth: 220 }}
      onClick={(e) => { e.stopPropagation(); selectNode(id) }}
    >
      {/* Selection ring */}
      {selected && (
        <div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            boxShadow: `0 0 0 2px ${colors.bg}, 0 4px 16px ${colors.bg}44`,
            borderRadius: 14,
          }}
        />
      )}

      {/* Delete button */}
      <button
        className="absolute -top-2 -right-2 z-10 h-5 w-5 rounded-full bg-red-500 text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity shadow-sm flex items-center justify-center"
        onClick={(e) => { e.stopPropagation(); deleteNode(id) }}
        title="Delete node"
      >
        ×
      </button>

      <div
        className="rounded-xl bg-white overflow-hidden"
        style={{
          boxShadow: selected
            ? `0 0 0 2px ${colors.bg}, 0 4px 16px ${colors.bg}33`
            : '0 1px 3px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)',
          transition: 'box-shadow 0.15s ease',
        }}
      >
        {/* Header stripe */}
        <div
          className="flex items-center gap-2 px-3 py-2.5"
          style={{ background: colors.softBg, borderBottom: `1px solid ${colors.bg}33` }}
        >
          <span
            className="flex items-center justify-center h-6 w-6 rounded-md text-white text-xs"
            style={{ background: colors.bg }}
          >
            {icon}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: colors.text }}>
              {title}
            </p>
            {subtitle && (
              <p className="text-[10px] truncate" style={{ color: colors.icon }}>
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Body */}
        {children && (
          <div className="px-3 py-2.5 text-xs text-secondary space-y-1">
            {children}
          </div>
        )}
      </div>

      {/* Handles */}
      {showTargetHandle && (
        <Handle
          type="target"
          position={Position.Top}
          className="!h-3 !w-3 !border-2 !bg-white"
          style={{ borderColor: colors.bg }}
        />
      )}
      {showSourceHandle && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="!h-3 !w-3 !border-2 !bg-white"
          style={{ borderColor: colors.bg }}
        />
      )}
    </div>
  )
}
