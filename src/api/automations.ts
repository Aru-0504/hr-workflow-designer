import type { AutomationAction } from '@/types'

const MOCK_AUTOMATIONS: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body'],
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient', 'format'],
  },
  {
    id: 'slack_notify',
    label: 'Slack Notification',
    params: ['channel', 'message'],
  },
  {
    id: 'create_ticket',
    label: 'Create JIRA Ticket',
    params: ['project', 'summary', 'assignee'],
  },
  {
    id: 'update_hris',
    label: 'Update HRIS Record',
    params: ['employeeId', 'field', 'value'],
  },
  {
    id: 'schedule_meeting',
    label: 'Schedule Meeting',
    params: ['attendees', 'title', 'duration'],
  },
]

export async function fetchAutomations(): Promise<AutomationAction[]> {
  // Simulate network latency
  await new Promise((res) => setTimeout(res, 300))
  return MOCK_AUTOMATIONS
}

export function getAutomationById(id: string): AutomationAction | undefined {
  return MOCK_AUTOMATIONS.find((a) => a.id === id)
}
