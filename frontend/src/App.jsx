import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import WorkflowBuilder from './components/WorkflowBuilder'
import ChatInterface from './components/ChatInterface'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('builder') // 'builder' or 'chat'
  const [selectedWorkflow, setSelectedWorkflow] = useState(null)

  return (
    <div className="app">
      <Toaster position="top-right" />
      
      <header className="app-header">
        <div className="header-content">
          <h1>🤖 AI Workflow Builder</h1>
          <nav className="nav-tabs">
            <button
              className={`nav-tab ${currentView === 'builder' ? 'active' : ''}`}
              onClick={() => setCurrentView('builder')}
            >
              <span className="nav-icon">🏗️</span>
              Build Workflow
            </button>
            <button
              className={`nav-tab ${currentView === 'chat' ? 'active' : ''}`}
              onClick={() => setCurrentView('chat')}
              disabled={!selectedWorkflow}
            >
              <span className="nav-icon">💬</span>
              Chat with Stack
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {currentView === 'builder' ? (
          <WorkflowBuilder 
            onWorkflowSelect={(workflow) => {
              setSelectedWorkflow(workflow)
              setCurrentView('chat')
            }}
          />
        ) : (
          <ChatInterface 
            workflow={selectedWorkflow}
            onBack={() => setCurrentView('builder')}
          />
        )}
      </main>
    </div>
  )
}

export default App


