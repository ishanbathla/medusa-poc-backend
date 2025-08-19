// Simple fetch-based Medusa client for development without API keys
const baseURL = process.env.MEDUSA_BACKEND_URL || 'http://localhost:9000'

// Real API key from seeding
const API_KEY = 'pk_0040dde23a3dc026fd9a933b4aa8ed3e18e36735ae5dc8c8cf4e791da860749e'

// Helper function to make API calls with real API key
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${baseURL}${endpoint}`
  const headers = {
    'Content-Type': 'application/json',
    'x-publishable-api-key': API_KEY,
    ...options.headers,
  }

  const response = await fetch(url, {
    ...options,
    headers,
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  return response.json()
}

// Export API methods
export const products = {
  list: () => apiCall('/store/products'),
  retrieve: (id: string) => apiCall(`/store/products/${id}`),
}



export const regions = {
  list: () => apiCall('/store/regions'),
  retrieve: (id: string) => apiCall(`/store/regions/${id}`),
}

export const cart = {
  create: () => apiCall('/store/carts', { method: 'POST' }),
  retrieve: (id: string) => apiCall(`/store/carts/${id}`),
  update: (id: string, data: any) => apiCall(`/store/carts/${id}`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),
}

export const collections = {
  list: () => apiCall('/store/collections'),
  retrieve: (id: string) => apiCall(`/store/collections/${id}`),
}

export const categories = {
  list: () => apiCall('/store/product-categories'),
  retrieve: (id: string) => apiCall(`/store/product-categories/${id}`),
}

// Default export for backward compatibility
export default {
  products,
  regions,
  cart,
  collections,
  categories,
} 