import type { WorkflowEdge, WorkflowNode, ValidationIssue } from '@/types'

// ─── Cycle Detection (DFS) ────────────────────────────────────────────────────
export function hasCycle(nodes: WorkflowNode[], edges: WorkflowEdge[]): boolean {
  const adj = new Map<string, string[]>()
  for (const n of nodes) adj.set(n.id, [])
  for (const e of edges) adj.get(e.source)?.push(e.target)

  const visited = new Set<string>()
  const inStack = new Set<string>()

  function dfs(id: string): boolean {
    visited.add(id)
    inStack.add(id)
    for (const neighbor of adj.get(id) ?? []) {
      if (!visited.has(neighbor) && dfs(neighbor)) return true
      if (inStack.has(neighbor)) return true
    }
    inStack.delete(id)
    return false
  }

  for (const node of nodes) {
    if (!visited.has(node.id) && dfs(node.id)) return true
  }
  return false
}

// ─── Workflow Validation ──────────────────────────────────────────────────────
export function validateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  if (nodes.length === 0) {
    issues.push({ id: 'empty', severity: 'error', message: 'Workflow is empty. Add at least a Start and End node.' })
    return issues
  }

  const startNodes = nodes.filter((n) => n.data.type === 'start')
  const endNodes = nodes.filter((n) => n.data.type === 'end')

  if (startNodes.length === 0) {
    issues.push({ id: 'no-start', severity: 'error', message: 'Workflow must have a Start node.' })
  }
  if (startNodes.length > 1) {
    issues.push({ id: 'multi-start', severity: 'warning', message: 'Multiple Start nodes detected. Only one is recommended.' })
  }
  if (endNodes.length === 0) {
    issues.push({ id: 'no-end', severity: 'error', message: 'Workflow must have an End node.' })
  }

  // Disconnected nodes
  const connectedIds = new Set<string>()
  for (const e of edges) {
    connectedIds.add(e.source)
    connectedIds.add(e.target)
  }
  for (const node of nodes) {
    if (!connectedIds.has(node.id) && nodes.length > 1) {
      issues.push({
        id: `disconnected-${node.id}`,
        severity: 'warning',
        message: `Node "${(node.data as { title?: string }).title ?? node.id}" is not connected.`,
        nodeId: node.id,
      })
    }
  }

  // Cycle detection
  if (hasCycle(nodes, edges)) {
    issues.push({ id: 'cycle', severity: 'error', message: 'Cycle detected in workflow. Workflows must be acyclic.' })
  }

  return issues
}
