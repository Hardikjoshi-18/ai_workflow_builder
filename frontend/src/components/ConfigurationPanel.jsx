import { useState, useEffect } from 'react'
import { FiSettings, FiX } from 'react-icons/fi'
import './ConfigurationPanel.css'

const defaultConfigs = {
  userQuery: {
    enabled: true,
  },
  knowledgeBase: {
    enabled: true,
    top_k: 5,
    chunk_size: 1000,
  },
  llmEngine: {
    provider: 'openai',
    model: 'gpt-4',
    temperature: 0.7,
    system_prompt: 'You are a helpful AI assistant.',
    use_web_search: false,
    web_search_provider: 'brave',
  },
  output: {
    enabled: true,
  },
}

function ConfigurationPanel({ node, onUpdateNode }) {
  const [config, setConfig] = useState({})

  useEffect(() => {
    if (node) {
      const nodeConfig = node.data?.config || defaultConfigs[node.type] || {}
      setConfig(nodeConfig)
    }
  }, [node])

  const handleChange = (field, value) => {
    const newConfig = { ...config, [field]: value }
    setConfig(newConfig)
    onUpdateNode({ config: newConfig })
  }

  if (!node) {
    return (
      <div className="configuration-panel empty">
        <div className="empty-state">
          <FiSettings size={48} />
          <h3>No Component Selected</h3>
          <p>Click on a component to configure it</p>
        </div>
      </div>
    )
  }

  return (
    <div className="configuration-panel">
      <div className="panel-header">
        <h3>Configuration</h3>
        <span className="component-type">{node.type}</span>
      </div>

      <div className="panel-content">
        {/* User Query Configuration */}
        {node.type === 'userQuery' && (
          <div className="config-section">
            <label>
              <input
                type="checkbox"
                checked={config.enabled !== false}
                onChange={(e) => handleChange('enabled', e.target.checked)}
              />
              <span>Enabled</span>
            </label>
          </div>
        )}

        {/* Knowledge Base Configuration */}
        {node.type === 'knowledgeBase' && (
          <>
            <div className="config-section">
              <label>
                <input
                  type="checkbox"
                  checked={config.enabled !== false}
                  onChange={(e) => handleChange('enabled', e.target.checked)}
                />
                <span>Enable Knowledge Base</span>
              </label>
            </div>

            <div className="config-section">
              <label>
                Top K Results
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={config.top_k || 5}
                  onChange={(e) => handleChange('top_k', parseInt(e.target.value))}
                />
              </label>
            </div>

            <div className="config-section">
              <label>
                Chunk Size
                <input
                  type="number"
                  min="100"
                  max="2000"
                  step="100"
                  value={config.chunk_size || 1000}
                  onChange={(e) => handleChange('chunk_size', parseInt(e.target.value))}
                />
              </label>
            </div>
          </>
        )}

        {/* LLM Engine Configuration */}
        {node.type === 'llmEngine' && (
          <>
            <div className="config-section">
              <label>
                Provider
                <select
                  value={config.provider || 'openai'}
                  onChange={(e) => handleChange('provider', e.target.value)}
                >
                  <option value="openai">OpenAI</option>
                  <option value="gemini">Google Gemini</option>
                </select>
              </label>
            </div>

            <div className="config-section">
              <label>
                Model
                <select
                  value={config.model || 'gpt-4'}
                  onChange={(e) => handleChange('model', e.target.value)}
                >
                  <option value="gpt-4">GPT-4</option>
                  <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                  <option value="gpt-4-turbo">GPT-4 Turbo</option>
                </select>
              </label>
            </div>

            <div className="config-section">
              <label>
                Temperature: {config.temperature || 0.7}
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={config.temperature || 0.7}
                  onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
                />
              </label>
            </div>

            <div className="config-section">
              <label>
                System Prompt
                <textarea
                  rows="4"
                  value={config.system_prompt || ''}
                  onChange={(e) => handleChange('system_prompt', e.target.value)}
                  placeholder="Enter system prompt..."
                />
              </label>
            </div>

            <div className="config-section">
              <label>
                <input
                  type="checkbox"
                  checked={config.use_web_search || false}
                  onChange={(e) => handleChange('use_web_search', e.target.checked)}
                />
                <span>Enable Web Search</span>
              </label>
            </div>

            {config.use_web_search && (
              <div className="config-section">
                <label>
                  Web Search Provider
                  <select
                    value={config.web_search_provider || 'brave'}
                    onChange={(e) => handleChange('web_search_provider', e.target.value)}
                  >
                    <option value="brave">Brave Search</option>
                    <option value="serpapi">SerpAPI</option>
                  </select>
                </label>
              </div>
            )}
          </>
        )}

        {/* Output Configuration */}
        {node.type === 'output' && (
          <div className="config-section">
            <label>
              <input
                type="checkbox"
                checked={config.enabled !== false}
                onChange={(e) => handleChange('enabled', e.target.checked)}
              />
              <span>Enabled</span>
            </label>
          </div>
        )}

        <div className="config-section">
          <button className="btn-reset" onClick={() => setConfig(defaultConfigs[node.type])}>
            Reset to Default
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfigurationPanel


