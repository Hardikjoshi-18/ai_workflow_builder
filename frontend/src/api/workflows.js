import api from './axios'
import toast from 'react-hot-toast'

export const workflowAPI = {
  // Get all workflows
  getAll: async () => {
    try {
      const response = await api.get('/api/workflows/')
      return response.data
    } catch (error) {
      toast.error('Failed to fetch workflows')
      throw error
    }
  },

  // Get single workflow
  getById: async (id) => {
    try {
      const response = await api.get(`/api/workflows/${id}`)
      return response.data
    } catch (error) {
      toast.error('Failed to fetch workflow')
      throw error
    }
  },

  // Create workflow
  create: async (workflowData) => {
    try {
      const response = await api.post('/api/workflows/', workflowData)
      toast.success('Workflow created successfully!')
      return response.data
    } catch (error) {
      toast.error('Failed to create workflow')
      throw error
    }
  },

  // Update workflow
  update: async (id, workflowData) => {
    try {
      const response = await api.put(`/api/workflows/${id}`, workflowData)
      toast.success('Workflow updated successfully!')
      return response.data
    } catch (error) {
      toast.error('Failed to update workflow')
      throw error
    }
  },

  // Delete workflow
  delete: async (id) => {
    try {
      await api.delete(`/api/workflows/${id}`)
      toast.success('Workflow deleted successfully!')
    } catch (error) {
      toast.error('Failed to delete workflow')
      throw error
    }
  },

  // Upload document
  uploadDocument: async (workflowId, file) => {
    try {
      const formData = new FormData()
      formData.append('file', file)
      
      const response = await api.post(
        `/api/workflows/${workflowId}/documents/`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )
      toast.success('Document uploaded and processed!')
      return response.data
    } catch (error) {
      toast.error('Failed to upload document')
      throw error
    }
  },

  // Get documents
  getDocuments: async (workflowId) => {
    try {
      const response = await api.get(`/api/workflows/${workflowId}/documents/`)
      return response.data
    } catch (error) {
      toast.error('Failed to fetch documents')
      throw error
    }
  },

  // Delete document
  deleteDocument: async (documentId) => {
    try {
      await api.delete(`/api/documents/${documentId}`)
      toast.success('Document deleted successfully!')
    } catch (error) {
      toast.error('Failed to delete document')
      throw error
    }
  },
}

export default workflowAPI


