import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests (simplified for demo)
api.interceptors.request.use((config) => {
  // In a real app, get token from localStorage or auth context
  config.headers.Authorization = `Bearer demo_token`
  return config
})

export default api


