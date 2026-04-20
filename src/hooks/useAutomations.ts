import { useEffect, useState } from 'react'
import { fetchAutomations } from '@/api'
import type { AutomationAction } from '@/types'

interface UseAutomationsResult {
  automations: AutomationAction[]
  loading: boolean
  error: string | null
}

export function useAutomations(): UseAutomationsResult {
  const [automations, setAutomations] = useState<AutomationAction[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    fetchAutomations()
      .then(setAutomations)
      .catch(() => setError('Failed to load automations'))
      .finally(() => setLoading(false))
  }, [])

  return { automations, loading, error }
}
