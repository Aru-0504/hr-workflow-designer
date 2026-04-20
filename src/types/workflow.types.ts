import type { Node, Edge } from 'reactflow'
import type { AnyNodeData } from './node.types'

// ─── Typed React Flow Node ────────────────────────────────────────────────────
export type WorkflowNode = Node<AnyNodeData>
export type WorkflowEdge = Edge

// ─── Workflow Serialization ───────────────────────────────────────────────────
export interface WorkflowGraph {
  id: string
  name: string
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
  createdAt: string
}

// ─── Validation ───────────────────────────────────────────────────────────────
export type ValidationSeverity = 'error' | 'warning'

export interface ValidationIssue {
  id: string
  severity: ValidationSeverity
  message: string
  nodeId?: string
}
