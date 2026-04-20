// ─── Node Type Discriminants ─────────────────────────────────────────────────
export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end'

// ─── Per-node Data Shapes ────────────────────────────────────────────────────
export interface KeyValuePair {
  id: string
  key: string
  value: string
}

export interface StartNodeData {
  type: 'start'
  title: string
  metadata: KeyValuePair[]
}

export interface TaskNodeData {
  type: 'task'
  title: string
  description: string
  assignee: string
  dueDate: string
  customFields: KeyValuePair[]
}

export interface ApprovalNodeData {
  type: 'approval'
  title: string
  approverRole: 'Manager' | 'HRBP' | 'Director' | 'VP' | string
  autoApproveThreshold: number
}

export interface AutomatedNodeData {
  type: 'automated'
  title: string
  actionId: string
  actionLabel: string
  params: Record<string, string>
}

export interface EndNodeData {
  type: 'end'
  endMessage: string
  summaryFlag: boolean
}

export type AnyNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData
