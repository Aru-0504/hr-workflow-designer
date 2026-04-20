import type { KeyValuePair } from '@/types'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

interface KeyValueEditorProps {
  pairs: KeyValuePair[]
  onChange: (pairs: KeyValuePair[]) => void
  label?: string
  keyPlaceholder?: string
  valuePlaceholder?: string
}

export function KeyValueEditor({
  pairs,
  onChange,
  label = 'Custom Fields',
  keyPlaceholder = 'key',
  valuePlaceholder = 'value',
}: KeyValueEditorProps) {
  const add = () =>
    onChange([...pairs, { id: crypto.randomUUID(), key: '', value: '' }])

  const update = (id: string, field: 'key' | 'value', val: string) =>
    onChange(pairs.map((p) => (p.id === id ? { ...p, [field]: val } : p)))

  const remove = (id: string) => onChange(pairs.filter((p) => p.id !== id))

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-secondary">{label}</span>
        <Button variant="ghost" size="sm" onClick={add}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
            <path d="M8 3v10M3 8h10" strokeLinecap="round" />
          </svg>
          Add
        </Button>
      </div>

      {pairs.length === 0 && (
        <p className="text-[11px] text-muted text-center py-2 bg-gray-50 rounded-lg border border-dashed border-border">
          No fields yet — click Add
        </p>
      )}

      <div className="space-y-1.5">
        {pairs.map((pair) => (
          <div key={pair.id} className="flex items-center gap-1.5">
            <Input
              value={pair.key}
              onChange={(e) => update(pair.id, 'key', e.target.value)}
              placeholder={keyPlaceholder}
              className="flex-1 text-[11px]"
            />
            <span className="text-muted text-xs">:</span>
            <Input
              value={pair.value}
              onChange={(e) => update(pair.id, 'value', e.target.value)}
              placeholder={valuePlaceholder}
              className="flex-1 text-[11px]"
            />
            <button
              onClick={() => remove(pair.id)}
              className="text-muted hover:text-red-500 transition-colors p-0.5 rounded"
              title="Remove"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                <path d="M3 3l10 10M13 3L3 13" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
