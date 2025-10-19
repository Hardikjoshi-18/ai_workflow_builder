import { useState, useCallback, useEffect } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
} from 'reactflow'
import 'reactflow/dist/style.css'
import ComponentLibrary from './ComponentLibrary'
import ConfigurationPanel from './ConfigurationPanel'
import WorkflowList from './WorkflowList'
import { workflowAPI } from '../api/workflows'
import toast from 'react-hot-toast'
import './WorkflowBuilder.css'

// Custom Node Components
import UserQueryNode from './nodes/UserQueryNode'
import KnowledgeBaseNode from './nodes/KnowledgeBaseNode'
import LLMEngineNode from './nodes/LLMEngineNode'
import OutputNode from './nodes/OutputNode'

const nodeTypes = {
  userQuery: UserQueryNode,
  knowledgeBase: KnowledgeBaseNode,
  llmEngine: LLMEngineNode,
  output: OutputNode,
}

function WorkflowBuilder({ onWorkflowSelect }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [selectedNode, setSelectedNode] = useState(null)
  const [showWorkflowList, setShowWorkflowList] = useState(false)
  const [workflows, setWorkflows] = useState([])
  const [workflowName, setWorkflowName] = useState('')
  const [workflowDescription, setWorkflowDescription] = useState('')

  // Load workflows on mount
  useEffect(() => {
    loadWorkflows()
  }, [])

  const loadWorkflows = async () => {
    try {
      const data = await workflowAPI.getAll()
      setWorkflows(data)
    } catch (error) {
      console.error('Failed to load workflows:', error)
    }
  }

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onNodeClick = (event, node) => {
    setSelectedNode(node)
  }

  const handleAddComponent = (componentType) => {
    const newNode = {
      id: `${componentType}_${Date.now()}`,
      type: componentType,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { label: getComponentLabel(componentType) },
    }
    setNodes((nds) => [...nds, newNode])
  }

  const getComponentLabel = (type) => {
    const labels = {
      userQuery: 'User Query',
      knowledgeBase: 'Knowledge Base',
      llmEngine: 'LLM Engine',
      output: 'Output',
    }
    return labels[type] || type
  }

  const handleSaveWorkflow = async () => {
    if (!workflowName.trim()) {
      toast.error('Please enter a workflow name')
      return
    }

    if (nodes.length === 0) {
      toast.error('Please add at least one component')
      return
    }

    try {
      const workflowData = {
        name: workflowName,
        description: workflowDescription,
        nodes: nodes,
        edges: edges,
        configuration: {},
      }

      await workflowAPI.create(workflowData)
      setWorkflowName('')
      setWorkflowDescription('')
      loadWorkflows()
    } catch (error) {
      console.error('Failed to save workflow:', error)
    }
  }

  const handleLoadWorkflow = async (workflow) => {
    setNodes(workflow.nodes)
    setEdges(workflow.edges)
    setWorkflowName(workflow.name)
    setWorkflowDescription(workflow.description || '')
    setShowWorkflowList(false)
    toast.success('Workflow loaded!')
  }

  const handleDeleteWorkflow = async (id) => {
    if (window.confirm('Are you sure you want to delete this workflow?')) {
      try {
        await workflowAPI.delete(id)
        loadWorkflows()
      } catch (error) {
        console.error('Failed to delete workflow:', error)
      }
    }
  }

  const handleValidateWorkflow = () => {
    // Check if there's a userQuery node
    const hasUserQuery = nodes.some((node) => node.type === 'userQuery')
    if (!hasUserQuery) {
      toast.error('Workflow must have a User Query component')
      return false
    }

    // Check if there's an output node
    const hasOutput = nodes.some((node) => node.type === 'output')
    if (!hasOutput) {
      toast.error('Workflow must have an Output component')
      return false
    }

    // Check if nodes are connected
    if (edges.length === 0) {
      toast.error('Please connect the components')
      return false
    }

    toast.success('Workflow is valid!')
    return true
  }

  const handleClearCanvas = () => {
    if (window.confirm('Are you sure you want to clear the canvas?')) {
      setNodes([])
      setEdges([])
      setSelectedNode(null)
      setWorkflowName('')
      setWorkflowDescription('')
    }
  }

  return (
    <div className="workflow-builder">
      {/* Sidebar - Component Library */}
      <aside className="sidebar-left">
        <ComponentLibrary onAddComponent={handleAddComponent} />
      </aside>

      {/* Main Canvas */}
      <div className="canvas-container">
        <div className="canvas-header">
          <div className="workflow-info">
            <input
              type="text"
              placeholder="Workflow Name"
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              className="workflow-name-input"
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={workflowDescription}
              onChange={(e) => setWorkflowDescription(e.target.value)}
              className="workflow-desc-input"
            />
          </div>
          <div className="canvas-actions">
            <button
              className="btn btn-secondary"
              onClick={() => setShowWorkflowList(!showWorkflowList)}
            >
              📁 Saved Workflows
            </button>
            <button className="btn btn-secondary" onClick={handleClearCanvas}>
              🗑️ Clear
            </button>
            <button className="btn btn-primary" onClick={handleValidateWorkflow}>
              ✓ Validate
            </button>
            <button className="btn btn-success" onClick={handleSaveWorkflow}>
              💾 Save Workflow
            </button>
          </div>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          className="react-flow-container"
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>

      {/* Sidebar - Configuration Panel */}
      <aside className="sidebar-right">
        <ConfigurationPanel
          node={selectedNode}
          onUpdateNode={(updatedData) => {
            setNodes((nds) =>
              nds.map((node) =>
                node.id === selectedNode?.id
                  ? { ...node, data: { ...node.data, ...updatedData } }
                  : node
              )
            )
          }}
        />
      </aside>

      {/* Workflow List Modal */}
      {showWorkflowList && (
        <WorkflowList
          workflows={workflows}
          onLoad={handleLoadWorkflow}
          onDelete={handleDeleteWorkflow}
          onClose={() => setShowWorkflowList(false)}
          onSelect={onWorkflowSelect}
        />
      )}
    </div>
  )
}

export default WorkflowBuilder


