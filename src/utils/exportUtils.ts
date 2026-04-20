import type { WorkflowGraph, WorkflowNode, WorkflowEdge } from '@/types'

export function exportWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
  name = 'My Workflow',
): WorkflowGraph {
  return {
    id: crypto.randomUUID(),
    name,
    nodes,
    edges,
    createdAt: new Date().toISOString(),
  }
}

export function downloadJSON(data: unknown, filename: string): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function parseWorkflowJSON(json: string): WorkflowGraph | null {
  try {
    const data = JSON.parse(json) as WorkflowGraph
    if (!data.nodes || !data.edges) return null
    return data
  } catch {
    return null
  }
}
