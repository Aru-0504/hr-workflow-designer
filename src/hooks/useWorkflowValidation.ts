import { useMemo } from 'react'
import { useWorkflowStore } from './useWorkflowStore'
import { validateWorkflow } from '@/utils/graphUtils'
import type { ValidationIssue } from '@/types'

export function useWorkflowValidation(): {
  issues: ValidationIssue[]
  hasErrors: boolean
  hasWarnings: boolean
} {
  const nodes = useWorkflowStore((s) => s.nodes)
  const edges = useWorkflowStore((s) => s.edges)

  const issues = useMemo(() => validateWorkflow(nodes, edges), [nodes, edges])
  const hasErrors = issues.some((i) => i.severity === 'error')
  const hasWarnings = issues.some((i) => i.severity === 'warning')

  return { issues, hasErrors, hasWarnings }
}
