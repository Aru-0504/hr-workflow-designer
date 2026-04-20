import type { NodeType } from '@/types'

export interface NodeColorConfig {
  bg: string
  softBg: string
  border: string
  text: string
  icon: string
  badge: string
  badgeText: string
}

export const NODE_COLORS: Record<NodeType, NodeColorConfig> = {
  start: {
    bg: '#22C55E',
    softBg: '#DCFCE7',
    border: '#16A34A',
    text: '#14532D',
    icon: '#16A34A',
    badge: '#22C55E',
    badgeText: '#FFFFFF',
  },
  task: {
    bg: '#3B82F6',
    softBg: '#DBEAFE',
    border: '#2563EB',
    text: '#1E3A8A',
    icon: '#2563EB',
    badge: '#3B82F6',
    badgeText: '#FFFFFF',
  },
  approval: {
    bg: '#F59E0B',
    softBg: '#FEF3C7',
    border: '#D97706',
    text: '#78350F',
    icon: '#D97706',
    badge: '#F59E0B',
    badgeText: '#FFFFFF',
  },
  automated: {
    bg: '#8B5CF6',
    softBg: '#EDE9FE',
    border: '#7C3AED',
    text: '#3B0764',
    icon: '#7C3AED',
    badge: '#8B5CF6',
    badgeText: '#FFFFFF',
  },
  end: {
    bg: '#EF4444',
    softBg: '#FEE2E2',
    border: '#DC2626',
    text: '#7F1D1D',
    icon: '#DC2626',
    badge: '#EF4444',
    badgeText: '#FFFFFF',
  },
}
