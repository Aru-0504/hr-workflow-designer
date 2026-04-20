// ─── Automations API ─────────────────────────────────────────────────────────
export interface AutomationAction {
  id: string
  label: string
  params: string[]
}

// ─── Simulate API ─────────────────────────────────────────────────────────────
export type StepStatus = 'pending' | 'running' | 'success' | 'skipped' | 'error'

export interface SimulationStep {
  stepIndex: number
  nodeId: string
  nodeType: string
  nodeTitle: string
  status: StepStatus
  message: string
  timestamp: string
  durationMs: number
  details?: Record<string, string>
}

export interface SimulationResult {
  success: boolean
  totalSteps: number
  executedAt: string
  steps: SimulationStep[]
  summary: string
}

export interface SimulatePayload {
  workflowId: string
  workflowName: string
  nodes: { id: string; type: string; data: Record<string, unknown> }[]
  edges: { source: string; target: string }[]
}
