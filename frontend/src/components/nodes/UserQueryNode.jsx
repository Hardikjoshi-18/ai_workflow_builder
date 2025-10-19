import { Handle, Position } from 'reactflow'
import { FiMessageSquare } from 'react-icons/fi'
import './NodeStyles.css'

function UserQueryNode({ data }) {
  return (
    <div className="custom-node user-query-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <FiMessageSquare className="node-icon" />
        <span className="node-title">User Query</span>
      </div>
      <div className="node-content">
        <p>Entry point for user queries</p>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export default UserQueryNode


