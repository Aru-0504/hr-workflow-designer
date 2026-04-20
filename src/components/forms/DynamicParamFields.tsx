import { Input } from '@/components/ui/Input'

interface DynamicParamFieldsProps {
  paramKeys: string[]
  values: Record<string, string>
  onChange: (params: Record<string, string>) => void
}

export function DynamicParamFields({
  paramKeys,
  values,
  onChange,
}: DynamicParamFieldsProps) {
  if (paramKeys.length === 0) return null

  const update = (key: string, val: string) =>
    onChange({ ...values, [key]: val })

  return (
    <div className="space-y-2">
      <span className="text-xs font-medium text-secondary">Action Parameters</span>
      {paramKeys.map((key) => (
        <Input
          key={key}
          label={key.charAt(0).toUpperCase() + key.slice(1)}
          value={values[key] ?? ''}
          onChange={(e) => update(key, e.target.value)}
          placeholder={`Enter ${key}`}
        />
      ))}
    </div>
  )
}
