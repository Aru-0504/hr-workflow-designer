import type {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
} from '@/types'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Toggle } from '@/components/ui/Toggle'
import { KeyValueEditor } from './KeyValueEditor'
import { DynamicParamFields } from './DynamicParamFields'
import { useAutomations } from '@/hooks/useAutomations'

// ─── Shared section wrapper ───────────────────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h4 className="text-[10px] font-semibold uppercase tracking-widest text-muted">{title}</h4>
      {children}
    </div>
  )
}

// ─── Start Node Form ──────────────────────────────────────────────────────────
interface StartNodeFormProps {
  data: StartNodeData
  onChange: (patch: Partial<StartNodeData>) => void
}
export function StartNodeForm({ data, onChange }: StartNodeFormProps) {
  return (
    <div className="space-y-5">
      <Section title="General">
        <Input
          label="Title"
          required
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Workflow entry point"
        />
      </Section>
      <div className="border-t border-border" />
      <Section title="Metadata">
        <KeyValueEditor
          pairs={data.metadata}
          onChange={(metadata) => onChange({ metadata })}
          label="Key-value pairs"
          keyPlaceholder="e.g. department"
          valuePlaceholder="e.g. Engineering"
        />
      </Section>
    </div>
  )
}

// ─── Task Node Form ───────────────────────────────────────────────────────────
interface TaskNodeFormProps {
  data: TaskNodeData
  onChange: (patch: Partial<TaskNodeData>) => void
}
export function TaskNodeForm({ data, onChange }: TaskNodeFormProps) {
  return (
    <div className="space-y-5">
      <Section title="General">
        <Input
          label="Title"
          required
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Task name"
        />
        <Textarea
          label="Description"
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="What needs to be done..."
          rows={3}
        />
      </Section>
      <div className="border-t border-border" />
      <Section title="Assignment">
        <Input
          label="Assignee"
          value={data.assignee}
          onChange={(e) => onChange({ assignee: e.target.value })}
          placeholder="e.g. john.doe@company.com"
        />
        <Input
          label="Due Date"
          type="date"
          value={data.dueDate}
          onChange={(e) => onChange({ dueDate: e.target.value })}
        />
      </Section>
      <div className="border-t border-border" />
      <Section title="Custom Fields">
        <KeyValueEditor
          pairs={data.customFields}
          onChange={(customFields) => onChange({ customFields })}
          label=""
          keyPlaceholder="field name"
          valuePlaceholder="value"
        />
      </Section>
    </div>
  )
}

// ─── Approval Node Form ───────────────────────────────────────────────────────
const APPROVER_ROLES = [
  { value: 'Manager', label: 'Manager' },
  { value: 'HRBP', label: 'HR Business Partner' },
  { value: 'Director', label: 'Director' },
  { value: 'VP', label: 'VP / Executive' },
  { value: 'CEO', label: 'CEO' },
]

interface ApprovalNodeFormProps {
  data: ApprovalNodeData
  onChange: (patch: Partial<ApprovalNodeData>) => void
}
export function ApprovalNodeForm({ data, onChange }: ApprovalNodeFormProps) {
  return (
    <div className="space-y-5">
      <Section title="General">
        <Input
          label="Title"
          required
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Approval step name"
        />
      </Section>
      <div className="border-t border-border" />
      <Section title="Approver">
        <Select
          label="Approver Role"
          value={data.approverRole}
          options={APPROVER_ROLES}
          onChange={(e) => onChange({ approverRole: e.target.value })}
        />
        <div className="space-y-1">
          <Input
            label="Auto-approve Threshold"
            type="number"
            min={0}
            value={data.autoApproveThreshold}
            onChange={(e) => onChange({ autoApproveThreshold: Number(e.target.value) })}
            hint="Set to 0 to disable auto-approval"
          />
        </div>
      </Section>
    </div>
  )
}

// ─── Automated Node Form ──────────────────────────────────────────────────────
interface AutomatedNodeFormProps {
  data: AutomatedNodeData
  onChange: (patch: Partial<AutomatedNodeData>) => void
}
export function AutomatedNodeForm({ data, onChange }: AutomatedNodeFormProps) {
  const { automations, loading } = useAutomations()

  const selectedAutomation = automations.find((a) => a.id === data.actionId)

  const handleActionChange = (actionId: string) => {
    const action = automations.find((a) => a.id === actionId)
    if (!action) return
    const freshParams: Record<string, string> = {}
    for (const p of action.params) freshParams[p] = data.params[p] ?? ''
    onChange({ actionId, actionLabel: action.label, params: freshParams })
  }

  return (
    <div className="space-y-5">
      <Section title="General">
        <Input
          label="Title"
          required
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Step name"
        />
      </Section>
      <div className="border-t border-border" />
      <Section title="Action">
        {loading ? (
          <p className="text-xs text-muted">Loading actions…</p>
        ) : (
          <Select
            label="Select Action"
            value={data.actionId}
            options={[
              { value: '', label: '— Choose an action —' },
              ...automations.map((a) => ({ value: a.id, label: a.label })),
            ]}
            onChange={(e) => handleActionChange(e.target.value)}
          />
        )}
      </Section>
      {selectedAutomation && (
        <>
          <div className="border-t border-border" />
          <Section title="Parameters">
            <DynamicParamFields
              paramKeys={selectedAutomation.params}
              values={data.params}
              onChange={(params) => onChange({ params })}
            />
          </Section>
        </>
      )}
    </div>
  )
}

// ─── End Node Form ────────────────────────────────────────────────────────────
interface EndNodeFormProps {
  data: EndNodeData
  onChange: (patch: Partial<EndNodeData>) => void
}
export function EndNodeForm({ data, onChange }: EndNodeFormProps) {
  return (
    <div className="space-y-5">
      <Section title="Completion">
        <Textarea
          label="End Message"
          value={data.endMessage}
          onChange={(e) => onChange({ endMessage: e.target.value })}
          placeholder="Workflow completed successfully."
          rows={3}
        />
      </Section>
      <div className="border-t border-border" />
      <Section title="Options">
        <Toggle
          checked={data.summaryFlag}
          onChange={(summaryFlag) => onChange({ summaryFlag })}
          label="Generate Summary"
          description="Email a summary report upon completion"
        />
      </Section>
    </div>
  )
}
