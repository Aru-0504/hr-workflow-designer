import type {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
  NodeType,
  AnyNodeData,
} from '@/types'

export const NODE_DEFAULTS: Record<NodeType, AnyNodeData> = {
  start: {
    type: 'start',
    title: 'Start',
    metadata: [],
  } satisfies StartNodeData,

  task: {
    type: 'task',
    title: 'New Task',
    description: '',
    assignee: '',
    dueDate: '',
    customFields: [],
  } satisfies TaskNodeData,

  approval: {
    type: 'approval',
    title: 'Approval Required',
    approverRole: 'Manager',
    autoApproveThreshold: 0,
  } satisfies ApprovalNodeData,

  automated: {
    type: 'automated',
    title: 'Automated Step',
    actionId: '',
    actionLabel: '',
    params: {},
  } satisfies AutomatedNodeData,

  end: {
    type: 'end',
    endMessage: 'Workflow completed successfully.',
    summaryFlag: false,
  } satisfies EndNodeData,
}

export const NODE_LABELS: Record<NodeType, string> = {
  start: 'Start',
  task: 'Task',
  approval: 'Approval',
  automated: 'Automated Step',
  end: 'End',
}

export const NODE_DESCRIPTIONS: Record<NodeType, string> = {
  start: 'Workflow entry point',
  task: 'Human task step',
  approval: 'Manager approval gate',
  automated: 'System-triggered action',
  end: 'Workflow completion',
}
