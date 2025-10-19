import { useState } from 'react'
import { FiPlay, FiTrash2, FiX } from 'react-icons/fi'
import './WorkflowList.css'

function WorkflowList({ workflows, onLoad, onDelete, onClose, onSelect }) {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredWorkflows = workflows.filter((workflow) =>
    workflow.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="workflow-list-modal">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-content">
        <div className="modal-header">
          <h2>Saved Workflows</h2>
          <button className="close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search workflows..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="workflows-list">
          {filteredWorkflows.length === 0 ? (
            <div className="empty-state">
              <p>No workflows found</p>
            </div>
          ) : (
            filteredWorkflows.map((workflow) => (
              <div key={workflow.id} className="workflow-card">
                <div className="workflow-info">
                  <h3>{workflow.name}</h3>
                  <p className="workflow-desc">
                    {workflow.description || 'No description'}
                  </p>
                  <p className="workflow-meta">
                    {workflow.nodes?.length || 0} components •{' '}
                    {new Date(workflow.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="workflow-actions">
                  <button
                    className="btn btn-load"
                    onClick={() => onLoad(workflow)}
                    title="Load workflow"
                  >
                    <FiPlay />
                  </button>
                  <button
                    className="btn btn-select"
                    onClick={() => {
                      onSelect(workflow)
                      onClose()
                    }}
                  >
                    Select
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => onDelete(workflow.id)}
                    title="Delete workflow"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default WorkflowList


