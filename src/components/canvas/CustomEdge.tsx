import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  useReactFlow,
  type EdgeProps,
} from 'reactflow'

export function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  selected,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX, sourceY, sourcePosition,
    targetX, targetY, targetPosition,
  })
  const { setEdges } = useReactFlow()

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: selected ? '#DC4F3A' : '#C8C3BA',
          strokeWidth: selected ? 2.5 : 2,
          transition: 'stroke 0.15s, stroke-width 0.15s',
        }}
        markerEnd={`url(#arrow-${selected ? 'selected' : 'default'})`}
      />
      <EdgeLabelRenderer>
        <div
          className="absolute pointer-events-all"
          style={{
            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
          }}
        >
          <button
            className="h-4 w-4 rounded-full bg-white border border-border text-muted text-[9px] font-bold opacity-0 hover:opacity-100 flex items-center justify-center shadow-sm hover:border-red-300 hover:text-red-500 transition-all"
            onClick={() => setEdges((eds) => eds.filter((e) => e.id !== id))}
            title="Delete edge"
          >
            ×
          </button>
        </div>
      </EdgeLabelRenderer>
    </>
  )
}

export const edgeTypes = { custom: CustomEdge }
