import { create } from 'zustand'
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type NodeChange,
  type EdgeChange,
  type Connection,
} from 'reactflow'
import type { WorkflowNode, WorkflowEdge, AnyNodeData, NodeType } from '@/types'
import { NODE_DEFAULTS } from '@/constants/nodeDefaults'

interface WorkflowStore {
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
  selectedNodeId: string | null
  workflowName: string

  // Node ops
  setNodes: (nodes: WorkflowNode[]) => void
  setEdges: (edges: WorkflowEdge[]) => void
  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  onConnect: (connection: Connection) => void
  addNode: (type: NodeType, position: { x: number; y: number }) => void
  updateNodeData: (id: string, data: Partial<AnyNodeData>) => void
  deleteNode: (id: string) => void
  deleteEdge: (id: string) => void

  // Selection
  selectNode: (id: string | null) => void
  getSelectedNode: () => WorkflowNode | undefined

  // Meta
  setWorkflowName: (name: string) => void
  loadWorkflow: (nodes: WorkflowNode[], edges: WorkflowEdge[]) => void
  clearWorkflow: () => void
}

export const useWorkflowStore = create<WorkflowStore>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  workflowName: 'Untitled Workflow',

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes) =>
    set((s) => ({ nodes: applyNodeChanges(changes, s.nodes) as WorkflowNode[] })),

  onEdgesChange: (changes) =>
    set((s) => ({ edges: applyEdgeChanges(changes, s.edges) as WorkflowEdge[] })),

  onConnect: (connection) =>
    set((s) => ({
      edges: addEdge(
        {
          ...connection,
          type: 'custom',
          animated: false,
          style: { stroke: '#C8C3BA', strokeWidth: 2 },
        },
        s.edges,
      ) as WorkflowEdge[],
    })),

  addNode: (type, position) => {
    const id = `${type}-${crypto.randomUUID().slice(0, 8)}`
    const defaultData = { ...NODE_DEFAULTS[type] } as AnyNodeData
    const newNode: WorkflowNode = {
      id,
      type,
      position,
      data: defaultData,
    }
    set((s) => ({ nodes: [...s.nodes, newNode] }))
  },

  updateNodeData: (id, patch) =>
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...patch } as AnyNodeData } : n,
      ),
    })),

  deleteNode: (id) =>
    set((s) => ({
      nodes: s.nodes.filter((n) => n.id !== id),
      edges: s.edges.filter((e) => e.source !== id && e.target !== id),
      selectedNodeId: s.selectedNodeId === id ? null : s.selectedNodeId,
    })),

  deleteEdge: (id) =>
    set((s) => ({ edges: s.edges.filter((e) => e.id !== id) })),

  selectNode: (id) => set({ selectedNodeId: id }),

  getSelectedNode: () => {
    const { nodes, selectedNodeId } = get()
    return nodes.find((n) => n.id === selectedNodeId)
  },

  setWorkflowName: (name) => set({ workflowName: name }),

  loadWorkflow: (nodes, edges) => set({ nodes, edges, selectedNodeId: null }),

  clearWorkflow: () => set({ nodes: [], edges: [], selectedNodeId: null }),
}))
