import { useState } from 'react'
import './ComponentLibrary.css'

function ComponentLibrary({ onAddComponent }) {
  const [searchTerm, setSearchTerm] = useState('')

  const components = [
    {
      type: 'userQuery',
      label: 'User Query',
      description: 'Entry point for user queries',
      icon: '💭'
    },
    {
      type: 'knowledgeBase',
      label: 'Knowledge Base',
      description: 'Document storage and retrieval',
      icon: '📚'
    },
    {
      type: 'llmEngine',
      label: 'LLM Engine',
      description: 'AI model for generating responses',
      icon: '🤖'
    },
    {
      type: 'output',
      label: 'Output',
      description: 'Display final response',
      icon: '📝'
    }
  ]

  const filteredComponents = components.filter(component =>
    component.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="component-library">
      <h3>Component Library</h3>
      <p className="library-description">Drag components to canvas</p>
      
      <input
        type="text"
        placeholder="Search components..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="component-search"
      />

      <div className="component-list">
        {filteredComponents.map((component) => (
          <div
            key={component.type}
            className="component-item"
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('application/reactflow', component.type)
              e.dataTransfer.effectAllowed = 'move'
            }}
            onClick={() => onAddComponent(component.type)}
          >
            <div className="component-icon">{component.icon}</div>
            <div className="component-info">
              <h4>{component.label}</h4>
              <p>{component.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ComponentLibrary


