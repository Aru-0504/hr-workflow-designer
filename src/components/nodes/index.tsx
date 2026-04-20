import type { NodeProps } from 'reactflow'
import type {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
} from '@/types'
import { BaseNode } from './BaseNode'

// ─── Icons (inline SVG for zero deps) ────────────────────────────────────────
const PlayIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12">
    <path d="M3 2.5l10 5.5-10 5.5V2.5z" />
  </svg>
)
const TaskIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" width="12" height="12">
    <rect x="2" y="2" width="12" height="12" rx="2" />
    <path d="M5 8l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const ApprovalIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" width="12" height="12">
    <circle cx="8" cy="6" r="3" />
    <path d="M2 14c0-3.3 2.7-5 6-5s6 1.7 6 5" strokeLinecap="round" />
    <path d="M10.5 4.5l1.5 1.5-3 3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const AutoIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" width="12" height="12">
    <path d="M8 2v2M8 12v2M2 8h2M12 8h2" strokeLinecap="round" />
    <circle cx="8" cy="8" r="3" />
  </svg>
)
const StopIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12">
    <rect x="3" y="3" width="10" height="10" rx="2" />
  </svg>
)

// ─── Start Node ───────────────────────────────────────────────────────────────
export function StartNode({ id, data, selected }: NodeProps<StartNodeData>) {
  return (
    <BaseNode
      id={id}
      type="start"
      selected={selected}
      showTargetHandle={false}
      icon={<PlayIcon />}
      title={data.title || 'Start'}
      subtitle="Entry point"
    >
      {data.metadata.length > 0 && (
        <div className="space-y-0.5">
          {data.metadata.slice(0, 2).map((kv) => (
            <div key={kv.id} className="flex gap-1.5 text-[10px]">
              <span className="text-muted font-medium truncate max-w-[80px]">{kv.key}:</span>
              <span className="text-secondary truncate">{kv.value}</span>
            </div>
          ))}
          {data.metadata.length > 2 && (
            <span className="text-[10px] text-muted">+{data.metadata.length - 2} more</span>
          )}
        </div>
      )}
    </BaseNode>
  )
}

// ─── Task Node ────────────────────────────────────────────────────────────────
export function TaskNode({ id, data, selected }: NodeProps<TaskNodeData>) {
  return (
    <BaseNode
      id={id}
      type="task"
      selected={selected}
      icon={<TaskIcon />}
      title={data.title || 'Task'}
      subtitle={data.assignee ? `→ ${data.assignee}` : 'Unassigned'}
    >
      <div className="space-y-1">
        {data.description && (
          <p className="text-[10px] text-muted line-clamp-2 leading-relaxed">{data.description}</p>
        )}
        {data.dueDate && (
          <div className="flex items-center gap-1 text-[10px] text-secondary">
            <span className="text-muted">Due:</span>
            {data.dueDate}
          </div>
        )}
      </div>
    </BaseNode>
  )
}

// ─── Approval Node ────────────────────────────────────────────────────────────
export function ApprovalNode({ id, data, selected }: NodeProps<ApprovalNodeData>) {
  return (
    <BaseNode
      id={id}
      type="approval"
      selected={selected}
      icon={<ApprovalIcon />}
      title={data.title || 'Approval'}
      subtitle={data.approverRole}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-muted">Auto-approve threshold</span>
        <span className="text-[10px] font-semibold text-secondary">
          {data.autoApproveThreshold > 0 ? `≥ ${data.autoApproveThreshold}` : 'Off'}
        </span>
      </div>
    </BaseNode>
  )
}

// ─── Automated Step Node ──────────────────────────────────────────────────────
export function AutomatedNode({ id, data, selected }: NodeProps<AutomatedNodeData>) {
  const paramCount = Object.keys(data.params).length
  return (
    <BaseNode
      id={id}
      type="automated"
      selected={selected}
      icon={<AutoIcon />}
      title={data.title || 'Automated Step'}
      subtitle={data.actionLabel || 'No action selected'}
    >
      {paramCount > 0 && (
        <div className="flex items-center gap-1 text-[10px] text-muted">
          <span>{paramCount} param{paramCount !== 1 ? 's' : ''} configured</span>
        </div>
      )}
    </BaseNode>
  )
}

// ─── End Node ─────────────────────────────────────────────────────────────────
export function EndNode({ id, data, selected }: NodeProps<EndNodeData>) {
  return (
    <BaseNode
      id={id}
      type="end"
      selected={selected}
      showSourceHandle={false}
      icon={<StopIcon />}
      title="End"
      subtitle={data.summaryFlag ? 'Summary enabled' : 'No summary'}
    >
      {data.endMessage && (
        <p className="text-[10px] text-muted line-clamp-2">{data.endMessage}</p>
      )}
    </BaseNode>
  )
}
