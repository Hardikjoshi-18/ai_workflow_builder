import { Handle, Position } from 'reactflow'
import { FiSend } from 'react-icons/fi'
import './NodeStyles.css'

function OutputNode({ data }) {
  return (
    <div className="custom-node output-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <FiSend className="node-icon" />
        <span className="node-title">Output</span>
      </div>
      <div className="node-content">
        <p>Display final response</p>
      </div>
    </div>
  )
}

export default OutputNode


