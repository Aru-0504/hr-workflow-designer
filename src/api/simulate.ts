import type {
  SimulatePayload,
  SimulationResult,
  SimulationStep,
  StepStatus,
} from '@/types'

// ─── Topological Sort (Kahn's Algorithm) ─────────────────────────────────────
function topoSort(
  nodes: SimulatePayload['nodes'],
  edges: SimulatePayload['edges'],
): string[] | null {
  const inDegree = new Map<string, number>()
  const adjList = new Map<string, string[]>()

  for (const node of nodes) {
    inDegree.set(node.id, 0)
    adjList.set(node.id, [])
  }

  for (const edge of edges) {
    inDegree.set(edge.target, (inDegree.get(edge.target) ?? 0) + 1)
    adjList.get(edge.source)?.push(edge.target)
  }

  const queue = nodes
    .filter((n) => inDegree.get(n.id) === 0)
    .map((n) => n.id)

  const sorted: string[] = []

  while (queue.length > 0) {
    const current = queue.shift()!
    sorted.push(current)
    for (const neighbor of adjList.get(current) ?? []) {
      const newDeg = (inDegree.get(neighbor) ?? 1) - 1
      inDegree.set(neighbor, newDeg)
      if (newDeg === 0) queue.push(neighbor)
    }
  }

  return sorted.length === nodes.length ? sorted : null // null = cycle detected
}

// ─── Step Message Generator ───────────────────────────────────────────────────
function buildStepMessage(
  node: SimulatePayload['nodes'][0],
  status: StepStatus,
): { message: string; details: Record<string, string> } {
  const data = node.data as Record<string, unknown>
  const title = (data['title'] as string | undefined) ?? node.type

  if (status === 'error') {
    return { message: `❌ Step failed: "${title}" encountered an error.`, details: {} }
  }

  switch (node.type) {
    case 'start':
      return {
        message: `🟢 Workflow initiated at "${title}"`,
        details: Object.fromEntries(
          ((data['metadata'] as { key: string; value: string }[] | undefined) ?? []).map(
            (kv) => [kv.key, kv.value],
          ),
        ),
      }
    case 'task':
      return {
        message: `📋 Task "${title}" assigned to ${(data['assignee'] as string | undefined) || 'Unassigned'}`,
        details: {
          assignee: (data['assignee'] as string | undefined) || '—',
          due: (data['dueDate'] as string | undefined) || '—',
          description: (data['description'] as string | undefined) || '—',
        },
      }
    case 'approval': {
      const threshold = data['autoApproveThreshold'] as number | undefined
      const autoApproved = threshold != null && threshold > 0
      return {
        message: autoApproved
          ? `✅ "${title}" auto-approved (threshold: ${threshold})`
          : `⏳ "${title}" pending approval from ${(data['approverRole'] as string | undefined) ?? 'Manager'}`,
        details: {
          approver: (data['approverRole'] as string | undefined) ?? '—',
          autoThreshold: String(threshold ?? 0),
        },
      }
    }
    case 'automated':
      return {
        message: `⚙️ Executing "${(data['actionLabel'] as string | undefined) || title}"`,
        details: {
          action: (data['actionLabel'] as string | undefined) ?? '—',
          ...((data['params'] as Record<string, string> | undefined) ?? {}),
        },
      }
    case 'end':
      return {
        message: `🏁 Workflow complete: ${(data['endMessage'] as string | undefined) || 'Done'}`,
        details: {
          summary: (data['summaryFlag'] as boolean | undefined) ? 'Yes' : 'No',
        },
      }
    default:
      return { message: `Step "${title}" executed.`, details: {} }
  }
}

// ─── Main Simulate Function ───────────────────────────────────────────────────
export async function simulateWorkflow(
  payload: SimulatePayload,
): Promise<SimulationResult> {
  await new Promise((res) => setTimeout(res, 600))

  const sorted = topoSort(payload.nodes, payload.edges)

  if (sorted === null) {
    return {
      success: false,
      totalSteps: 0,
      executedAt: new Date().toISOString(),
      steps: [],
      summary: '❌ Simulation failed: cycle detected in workflow graph.',
    }
  }

  const nodeMap = new Map(payload.nodes.map((n) => [n.id, n]))
  const steps: SimulationStep[] = []
  const now = Date.now()

  for (let i = 0; i < sorted.length; i++) {
    const node = nodeMap.get(sorted[i])
    if (!node) continue

    const duration = 200 + Math.floor(Math.random() * 600)
    await new Promise((res) => setTimeout(res, 50)) // stagger

    const status: StepStatus = 'success'
    const { message, details } = buildStepMessage(node, status)

    steps.push({
      stepIndex: i + 1,
      nodeId: node.id,
      nodeType: node.type,
      nodeTitle:
        ((node.data as Record<string, unknown>)['title'] as string | undefined) ?? node.type,
      status,
      message,
      timestamp: new Date(now + i * 300).toISOString(),
      durationMs: duration,
      details,
    })
  }

  return {
    success: true,
    totalSteps: steps.length,
    executedAt: new Date().toISOString(),
    steps,
    summary: `✅ Workflow executed ${steps.length} step${steps.length !== 1 ? 's' : ''} successfully.`,
  }
}
