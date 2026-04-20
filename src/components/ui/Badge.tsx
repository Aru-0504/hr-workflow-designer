import type { NodeType } from '@/types'
import { NODE_COLORS } from '@/constants/nodeColors'

interface NodeBadgeProps {
  type: NodeType
  label: string
}

export function NodeBadge({ type, label }: NodeBadgeProps) {
  const colors = NODE_COLORS[type]
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide"
      style={{ background: colors.softBg, color: colors.text }}
    >
      {label}
    </span>
  )
}
