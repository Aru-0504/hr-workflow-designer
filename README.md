# HR Workflow Designer

A production-quality visual workflow builder for HR processes. Built with React, TypeScript (strict mode), React Flow, Tailwind CSS, and Zustand.

---

## Getting Started

```bash
npm install
npm run dev        # development server → http://localhost:5173
npm run build      # production build
npm run lint       # ESLint
```

---

## Architecture

```
src/
├── types/              # All TypeScript interfaces (single source of truth)
│   ├── node.types.ts   # Per-node data shapes (StartNodeData, TaskNodeData, …)
│   ├── workflow.types.ts  # WorkflowNode, WorkflowEdge, ValidationIssue
│   └── api.types.ts    # AutomationAction, SimulationResult, SimulationStep
│
├── api/                # Mock API layer (no real backend)
│   ├── automations.ts  # GET /automations — returns action list with param schemas
│   └── simulate.ts     # POST /simulate — topological sort + step-by-step log
│
├── hooks/              # Custom React hooks (all state lives here)
│   ├── useWorkflowStore.ts    # Zustand store: nodes, edges, selection, CRUD
│   ├── useWorkflowValidation.ts  # Derived validation issues (memoised)
│   ├── useSimulation.ts       # Simulation run state + API call
│   └── useAutomations.ts      # Fetch + cache automation actions
│
├── constants/          # Static config (no logic)
│   ├── nodeDefaults.ts # Default data for each node type
│   └── nodeColors.ts   # Color palette per node type
│
├── utils/
│   ├── graphUtils.ts   # Cycle detection (DFS), workflow validation rules
│   └── exportUtils.ts  # JSON export/import/download helpers
│
└── components/
    ├── canvas/
    │   ├── WorkflowCanvas.tsx  # ReactFlow wrapper, drag-and-drop wiring
    │   ├── NodeSidebar.tsx     # Draggable node palette
    │   ├── CanvasToolbar.tsx   # Top bar: name, zoom, export/import, run
    │   └── CustomEdge.tsx      # Styled bezier edge with delete button
    │
    ├── nodes/
    │   ├── BaseNode.tsx        # Shared node shell (header, handles, delete)
    │   ├── index.tsx           # StartNode, TaskNode, ApprovalNode, AutomatedNode, EndNode
    │   └── nodeRegistry.ts     # { nodeTypes } map for ReactFlow
    │
    ├── forms/
    │   ├── NodeFormPanel.tsx   # Slide-in panel, dispatches to correct form
    │   ├── NodeForms.tsx       # All 5 form components (Start/Task/Approval/Auto/End)
    │   ├── KeyValueEditor.tsx  # Reusable key-value pair editor
    │   └── DynamicParamFields.tsx  # Renders params based on selected action
    │
    ├── panel/
    │   ├── SimulationPanel.tsx  # Modal: serialize → simulate → display log
    │   ├── ExecutionLog.tsx     # Animated step-by-step log renderer
    │   └── ValidationBanner.tsx # Error/warning banners
    │
    └── ui/
        ├── Button.tsx   # Variants: primary, secondary, ghost, danger
        ├── Input.tsx    # Input, Textarea, Select primitives
        ├── Toggle.tsx   # Boolean toggle
        └── Badge.tsx    # Node type badge
```

---

## Design Decisions

### State Management — Zustand
All workflow state (nodes, edges, selection, workflow name) lives in a single Zustand store (`useWorkflowStore`). Zustand was chosen over Context + useReducer because:
- No boilerplate reducer/action pattern
- Selector subscriptions prevent unnecessary re-renders
- Easy to use outside React components (e.g. in utility functions)

### Type System
Strict TypeScript throughout. Node data uses discriminated unions — `data.type` is the discriminant, so the compiler narrows correctly in every form component:
```ts
if (data.type === 'task') { /* TaskNodeData guaranteed */ }
```

### Mock API
Both API functions live in `src/api/` and simulate realistic async behaviour (300–600ms delays). The simulate function runs a real **Kahn's topological sort** on the graph before stepping through nodes — it correctly detects cycles and disconnected graphs.

### Validation
`useWorkflowValidation` is a derived hook (memoised with `useMemo`) that re-runs whenever nodes or edges change. Rules checked:
- Must have exactly one Start node
- Must have at least one End node
- No disconnected nodes
- No cycles (DFS)

### Forms
Each node type has an isolated form component. `NodeFormPanel` dispatches to the correct form via the `data.type` discriminant. `KeyValueEditor` and `DynamicParamFields` are shared primitives — DynamicParamFields re-generates its fields whenever the selected automation action changes, resetting unknown params cleanly.

### Custom Edge
Edges use a custom `CustomEdge` component that renders a delete button at the midpoint on hover. Arrow markers are defined once as SVG `<defs>` in the canvas and referenced by ID.

---

## Node Types

| Type | Key Fields | Handles |
|------|-----------|---------|
| Start | title, metadata KV pairs | Source only |
| Task | title*, description, assignee, due date, custom fields | Both |
| Approval | title, approver role, auto-approve threshold | Both |
| Automated | title, action (from API), dynamic params | Both |
| End | end message, summary flag | Target only |

---

## Mock API Reference

### `GET /automations`
Returns available automation actions with parameter schemas:
```json
[
  { "id": "send_email", "label": "Send Email", "params": ["to", "subject", "body"] },
  { "id": "generate_doc", "label": "Generate Document", "params": ["template", "recipient", "format"] },
  { "id": "slack_notify", "label": "Slack Notification", "params": ["channel", "message"] },
  { "id": "create_ticket", "label": "Create JIRA Ticket", "params": ["project", "summary", "assignee"] },
  { "id": "update_hris", "label": "Update HRIS Record", "params": ["employeeId", "field", "value"] },
  { "id": "schedule_meeting", "label": "Schedule Meeting", "params": ["attendees", "title", "duration"] }
]
```

### `POST /simulate`
Input: serialised workflow graph. Output: topologically-ordered execution log.

---

## What I Would Add With More Time

1. **Undo/Redo** — React Flow ships `useUndoable`; wiring it to the Zustand store is a one-afternoon task.
2. **Parallel branches** — the current model is linear; the topo-sort already handles DAGs, so the only work is UI affordances for branching.
3. **Condition edges** — edges with a label/condition expression (e.g. "approved = true"), rendered as a badge on the edge.
4. **Node templates** — save/load named node configs from `localStorage`.
5. **Real backend** — swap the mock API for a FastAPI or Express backend with PostgreSQL persistence.
6. **Auto-layout** — integrate `dagre` or `elk` for one-click graph layout.
7. **Drag-to-reorder** — allow reordering nodes in the sidebar by workflow position.
8. **Accessibility audit** — keyboard navigation for canvas operations.

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| TypeScript | 5 (strict) | Type safety |
| React Flow | 11 | Canvas + graph engine |
| Zustand | 4 | Global state |
| Tailwind CSS | 3 | Utility-first styling |
| Vite | 5 | Build tool |
| Lucide React | 0.383 | Icons |
