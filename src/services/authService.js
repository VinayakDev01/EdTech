import { apiClient } from './api'

// Authentication endpoints
export const authService = {
  // Login
  login: async (email, password) => {
    const response = await apiClient.post('/auth/login', { email, password })
    return response.data
  },

  // Signup
  signup: async (userData) => {
    const response = await apiClient.post('/auth/signup', userData)
    return response.data
  },

  // Logout
  logout: async () => {
    const response = await apiClient.post('/auth/logout')
    return response.data
  },

  // Refresh token
  refreshToken: async () => {
    const response = await apiClient.post('/auth/refresh-token')
    return response.data
  },

  // Forgot password
  forgotPassword: async (email) => {
    const response = await apiClient.post('/auth/forgot-password', { email })
    return response.data
  },

  // Reset password
  resetPassword: async (token, newPassword) => {
    const response = await apiClient.post('/auth/reset-password', {
      token,
      newPassword,
    })
    return response.data
  },

  // Verify OTP
  verifyOTP: async (email, otp) => {
    const response = await apiClient.post('/auth/verify-otp', { email, otp })
    return response.data
  },

  // Get user profile
  getUserProfile: async () => {
    const response = await apiClient.get('/auth/profile')
    return response.data
  },

  // Update user profile
  updateUserProfile: async (userData) => {
    const response = await apiClient.put('/auth/profile', userData)
    return response.data
  },
}

export default authService
