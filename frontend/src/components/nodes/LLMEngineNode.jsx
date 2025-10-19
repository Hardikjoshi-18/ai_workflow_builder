import { Handle, Position } from 'reactflow'
import { FiCpu } from 'react-icons/fi'
import './NodeStyles.css'

function LLMEngineNode({ data }) {
  const config = data?.config || {}
  const provider = config.provider || 'openai'
  const model = config.model || 'gpt-4'

  return (
    <div className="custom-node llm-engine-node">
      <Handle type="target" position={Position.Top} />
      <div className="node-header">
        <FiCpu className="node-icon" />
        <span className="node-title">LLM Engine</span>
      </div>
      <div className="node-content">
        <p>{provider.toUpperCase()}</p>
        <div className="node-badge">{model}</div>
        {config.use_web_search && (
          <div className="node-badge web-search">Web Search</div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export default LLMEngineNode


