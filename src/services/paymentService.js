import { apiClient } from './api'

export const paymentService = {
  // Initiate payment (Razorpay)
  initiatePayment: async (courseIds, couponCode = null) => {
    const response = await apiClient.post('/payments/initiate', {
      courseIds,
      couponCode,
    })
    return response.data
  },

  // Verify payment
  verifyPayment: async (paymentData) => {
    const response = await apiClient.post('/payments/verify', paymentData)
    return response.data
  },

  // Get payment history
  getPaymentHistory: async () => {
    const response = await apiClient.get('/payments/history')
    return response.data
  },

  // Get single payment details
  getPaymentDetails: async (paymentId) => {
    const response = await apiClient.get(`/payments/${paymentId}`)
    return response.data
  },

  // Apply coupon
  applyCoupon: async (couponCode) => {
    const response = await apiClient.post('/payments/apply-coupon', { couponCode })
    return response.data
  },

  // Download invoice
  downloadInvoice: async (paymentId) => {
    const response = await apiClient.get(`/payments/${paymentId}/invoice`, {
      responseType: 'blob',
    })
    return response.data
  },

  // Get available coupons
  getAvailableCoupons: async () => {
    const response = await apiClient.get('/payments/coupons')
    return response.data
  },
}

export default paymentService
