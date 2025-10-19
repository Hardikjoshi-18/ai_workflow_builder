import api from './axios'
import toast from 'react-hot-toast'

export const chatAPI = {
  // Create chat session
  createSession: async (sessionData) => {
    try {
      const response = await api.post('/api/chat-sessions/', sessionData)
      return response.data
    } catch (error) {
      toast.error('Failed to create chat session')
      throw error
    }
  },

  // Get chat sessions
  getSessions: async (workflowId) => {
    try {
      const response = await api.get('/api/chat-sessions/', {
        params: { workflow_id: workflowId },
      })
      return response.data
    } catch (error) {
      toast.error('Failed to fetch chat sessions')
      throw error
    }
  },

  // Get messages
  getMessages: async (sessionId) => {
    try {
      const response = await api.get(`/api/chat-sessions/${sessionId}/messages/`)
      return response.data
    } catch (error) {
      toast.error('Failed to fetch messages')
      throw error
    }
  },

  // Execute query
  executeQuery: async (queryData) => {
    try {
      const response = await api.post('/api/query/', queryData)
      return response.data
    } catch (error) {
      toast.error('Failed to execute query')
      throw error
    }
  },
}

export default chatAPI


