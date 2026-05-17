import { apiClient } from './api'

export const coursesService = {
  // Get all courses
  getAllCourses: async (params = {}) => {
    const response = await apiClient.get('/courses', { params })
    return response.data
  },

  // Get single course
  getCourseById: async (courseId) => {
    const response = await apiClient.get(`/courses/${courseId}`)
    return response.data
  },

  // Get featured courses
  getFeaturedCourses: async () => {
    const response = await apiClient.get('/courses/featured')
    return response.data
  },

  // Get courses by category
  getCoursesByCategory: async (category) => {
    const response = await apiClient.get(`/courses/category/${category}`)
    return response.data
  },

  // Search courses
  searchCourses: async (query) => {
    const response = await apiClient.get('/courses/search', {
      params: { q: query },
    })
    return response.data
  },

  // Get my purchased courses
  getMyPurchasedCourses: async () => {
    const response = await apiClient.get('/courses/my-courses')
    return response.data
  },

  // Get course lessons
  getCourseLessons: async (courseId) => {
    const response = await apiClient.get(`/courses/${courseId}/lessons`)
    return response.data
  },

  // Get lesson details
  getLessonDetails: async (courseId, lessonId) => {
    const response = await apiClient.get(`/courses/${courseId}/lessons/${lessonId}`)
    return response.data
  },

  // Mark lesson as completed
  markLessonComplete: async (courseId, lessonId) => {
    const response = await apiClient.post(
      `/courses/${courseId}/lessons/${lessonId}/complete`
    )
    return response.data
  },

  // Get course progress
  getCourseProgress: async (courseId) => {
    const response = await apiClient.get(`/courses/${courseId}/progress`)
    return response.data
  },

  // Add course review
  addCourseReview: async (courseId, reviewData) => {
    const response = await apiClient.post(`/courses/${courseId}/reviews`, reviewData)
    return response.data
  },

  // Get course reviews
  getCourseReviews: async (courseId) => {
    const response = await apiClient.get(`/courses/${courseId}/reviews`)
    return response.data
  },
}

export default coursesService
