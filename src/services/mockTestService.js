import { apiClient } from './api'

export const mockTestService = {
  // Get all mock tests
  getAllMockTests: async (params = {}) => {
    const response = await apiClient.get('/mock-tests', { params })
    return response.data
  },

  // Get single mock test
  getMockTestById: async (testId) => {
    const response = await apiClient.get(`/mock-tests/${testId}`)
    return response.data
  },

  // Start mock test
  startMockTest: async (testId) => {
    const response = await apiClient.post(`/mock-tests/${testId}/start`)
    return response.data
  },

  // Submit mock test
  submitMockTest: async (testId, answers) => {
    const response = await apiClient.post(`/mock-tests/${testId}/submit`, { answers })
    return response.data
  },

  // Get test results
  getTestResults: async (testId) => {
    const response = await apiClient.get(`/mock-tests/${testId}/results`)
    return response.data
  },

  // Get my test history
  getMyTestHistory: async () => {
    const response = await apiClient.get('/mock-tests/my-history')
    return response.data
  },

  // Save test progress (for resume later)
  saveTestProgress: async (testId, progress) => {
    const response = await apiClient.post(`/mock-tests/${testId}/progress`, progress)
    return response.data
  },

  // Get leaderboard
  getLeaderboard: async (testId) => {
    const response = await apiClient.get(`/mock-tests/${testId}/leaderboard`)
    return response.data
  },

  // Get test analysis
  getTestAnalysis: async (testId) => {
    const response = await apiClient.get(`/mock-tests/${testId}/analysis`)
    return response.data
  },
}

export default mockTestService
