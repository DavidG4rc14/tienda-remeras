import { projectId, publicAnonKey } from './supabase/info'

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-fe8f026d`

export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  reviews: number
  colors: string[]
  sizes: string[]
  category: string
  stock: number
  isCustomizable: boolean
}

export interface CartItem {
  id: string
  product: Product
  customization?: any
  quantity: number
  unitPrice: number
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  address: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  joinDate: string
  totalOrders: number
  totalSpent: number
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  shippingAddress: any
  status: string
  createdAt: string
  updatedAt: string
}

const makeRequest = async (endpoint: string, options: RequestInit = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }))
    throw new Error(error.error || `HTTP error! status: ${response.status}`)
  }

  return response.json()
}

const makeAuthenticatedRequest = async (endpoint: string, accessToken: string, options: RequestInit = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }))
    throw new Error(error.error || `HTTP error! status: ${response.status}`)
  }

  return response.json()
}

// Products API
export const productAPI = {
  initializeProducts: async () => {
    return makeRequest('/init-products', { method: 'POST' })
  },

  getAll: async (): Promise<Product[]> => {
    return makeRequest('/products')
  },

  getById: async (id: string): Promise<Product> => {
    return makeRequest(`/products/${id}`)
  },

  updateStock: async (id: string, quantity: number) => {
    return makeRequest(`/products/${id}/stock`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    })
  },
}

// Auth API
export const authAPI = {
  signup: async (email: string, password: string, name: string) => {
    return makeRequest('/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    })
  },
}

// User API
export const userAPI = {
  getProfile: async (userId: string, accessToken: string): Promise<User> => {
    return makeAuthenticatedRequest(`/user/${userId}`, accessToken)
  },

  updateProfile: async (userId: string, accessToken: string, updates: Partial<User>) => {
    return makeAuthenticatedRequest(`/user/${userId}`, accessToken, {
      method: 'PUT',
      body: JSON.stringify(updates),
    })
  },
}

// Cart API
export const cartAPI = {
  get: async (userId: string, accessToken: string): Promise<CartItem[]> => {
    return makeAuthenticatedRequest(`/cart/${userId}`, accessToken)
  },

  add: async (userId: string, accessToken: string, product: Product, customization?: any, quantity: number = 1) => {
    return makeAuthenticatedRequest(`/cart/${userId}`, accessToken, {
      method: 'POST',
      body: JSON.stringify({ product, customization, quantity }),
    })
  },

  updateQuantity: async (userId: string, accessToken: string, itemId: string, quantity: number) => {
    return makeAuthenticatedRequest(`/cart/${userId}/${itemId}`, accessToken, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    })
  },

  remove: async (userId: string, accessToken: string, itemId: string) => {
    return makeAuthenticatedRequest(`/cart/${userId}/${itemId}`, accessToken, {
      method: 'DELETE',
    })
  },

  clear: async (userId: string, accessToken: string) => {
    return makeAuthenticatedRequest(`/cart/${userId}`, accessToken, {
      method: 'DELETE',
    })
  },
}

// Orders API
export const orderAPI = {
  create: async (accessToken: string, items: CartItem[], total: number, shippingAddress: any) => {
    return makeAuthenticatedRequest('/orders', accessToken, {
      method: 'POST',
      body: JSON.stringify({ items, total, shippingAddress }),
    })
  },

  getUserOrders: async (userId: string, accessToken: string): Promise<Order[]> => {
    return makeAuthenticatedRequest(`/orders/${userId}`, accessToken)
  },
}

// Design upload API
export const designAPI = {
  upload: async (accessToken: string, file: File) => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(`${API_BASE_URL}/upload-design`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown error' }))
      throw new Error(error.error || `HTTP error! status: ${response.status}`)
    }

    return response.json()
  },
}

// Gallery API
export const galleryAPI = {
  getImages: async (): Promise<string[]> => {
    return makeRequest('/gallery')
  },
}