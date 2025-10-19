import { Handle, Position } from 'reactflow'
import { FiDatabase } from 'react-icons/fi'
import './NodeStyles.css'

function KnowledgeBaseNode({ data }) {
  return (
    <div className="custom-node knowledge-base-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <FiDatabase className="node-icon" />
        <span className="node-title">Knowledge Base</span>
      </div>
      <div className="node-content">
        <p>Document storage & retrieval</p>
        {data?.config?.enabled !== false && (
          <div className="node-badge">Active</div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export default KnowledgeBaseNode


