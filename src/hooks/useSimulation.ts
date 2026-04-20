import { useState, useCallback } from 'react'
import { simulateWorkflow } from '@/api'
import { useWorkflowStore } from './useWorkflowStore'
import type { SimulationResult } from '@/types'

interface UseSimulationResult {
  result: SimulationResult | null
  running: boolean
  error: string | null
  run: () => Promise<void>
  reset: () => void
}

export function useSimulation(): UseSimulationResult {
  const [result, setResult] = useState<SimulationResult | null>(null)
  const [running, setRunning] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const nodes = useWorkflowStore((s) => s.nodes)
  const edges = useWorkflowStore((s) => s.edges)
  const workflowName = useWorkflowStore((s) => s.workflowName)

  const run = useCallback(async () => {
    setRunning(true)
    setError(null)
    setResult(null)

    try {
      const res = await simulateWorkflow({
        workflowId: crypto.randomUUID(),
        workflowName,
        nodes: nodes.map((n) => ({
          id: n.id,
          type: n.data.type,
          data: n.data as unknown as Record<string, unknown>,
        })),
        edges: edges.map((e) => ({ source: e.source, target: e.target })),
      })
      setResult(res)
    } catch {
      setError('Simulation failed unexpectedly.')
    } finally {
      setRunning(false)
    }
  }, [nodes, edges, workflowName])

  const reset = useCallback(() => {
    setResult(null)
    setError(null)
  }, [])

  return { result, running, error, run, reset }
}
