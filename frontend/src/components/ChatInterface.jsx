import { useState, useEffect, useRef } from 'react'
import { FiSend, FiArrowLeft, FiUpload } from 'react-icons/fi'
import { chatAPI, workflowAPI } from '../api'
import toast from 'react-hot-toast'
import './ChatInterface.css'

function ChatInterface({ workflow, onBack }) {
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sessionId, setSessionId] = useState(null)
  const [documents, setDocuments] = useState([])
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (workflow) {
      loadDocuments()
      createNewSession()
    }
  }, [workflow])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const createNewSession = async () => {
    try {
      const session = await chatAPI.createSession({
        session_name: `${workflow.name} - ${new Date().toLocaleString()}`,
        workflow_id: workflow.id,
      })
      setSessionId(session.id)
    } catch (error) {
      console.error('Failed to create session:', error)
    }
  }

  const loadDocuments = async () => {
    try {
      const docs = await workflowAPI.getDocuments(workflow.id)
      setDocuments(docs)
    } catch (error) {
      console.error('Failed to load documents:', error)
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      const response = await chatAPI.executeQuery({
        query: inputMessage,
        workflow_id: workflow.id,
        session_id: sessionId,
      })

      const assistantMessage = {
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
        metadata: response.metadata,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      toast.error('Failed to send message')
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are supported')
      return
    }

    try {
      await workflowAPI.uploadDocument(workflow.id, file)
      await loadDocuments()
      toast.success('Document uploaded and processed!')
    } catch (error) {
      console.error('Failed to upload document:', error)
    }
  }

  const handleDeleteDocument = async (documentId) => {
    try {
      await workflowAPI.deleteDocument(documentId)
      await loadDocuments()
    } catch (error) {
      console.error('Failed to delete document:', error)
    }
  }

  return (
    <div className="chat-interface">
      <div className="chat-sidebar">
        <div className="sidebar-section">
          <h3>Workflow: {workflow.name}</h3>
          <p className="workflow-desc">{workflow.description || 'No description'}</p>
        </div>

        <div className="sidebar-section">
          <div className="section-header">
            <h4>Knowledge Base</h4>
            <label className="upload-btn">
              <FiUpload />
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </label>
          </div>
          <div className="documents-list">
            {documents.length === 0 ? (
              <p className="empty-text">No documents uploaded</p>
            ) : (
              documents.map((doc) => (
                <div key={doc.id} className="document-item">
                  <span className="doc-name">{doc.filename}</span>
                  <span className="doc-size">
                    {(doc.file_size / 1024).toFixed(1)} KB
                  </span>
                  <button
                    className="delete-doc-btn"
                    onClick={() => handleDeleteDocument(doc.id)}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="sidebar-section">
          <h4>Components</h4>
          <div className="components-info">
            {workflow.nodes?.map((node) => (
              <div key={node.id} className="component-badge">
                {node.type}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="chat-main">
        <div className="chat-header">
          <button className="back-btn" onClick={onBack}>
            <FiArrowLeft /> Back to Builder
          </button>
          <h2>Chat with Stack</h2>
        </div>

        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="welcome-message">
              <h3>Welcome to {workflow.name}!</h3>
              <p>Ask me anything and I'll process it through your workflow.</p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`message ${message.role === 'user' ? 'user-message' : 'assistant-message'}`}
            >
              <div className="message-content">
                {message.content}
              </div>
              <div className="message-time">
                {message.timestamp.toLocaleTimeString()}
              </div>
              {message.metadata && (
                <div className="message-metadata">
                  Model: {message.metadata.model} • Time: {message.metadata.execution_time?.toFixed(2)}s
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="message assistant-message">
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !inputMessage.trim()}
            className="send-btn"
          >
            <FiSend />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatInterface


