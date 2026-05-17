// Constants for the application

export * from './mockData'

export const COURSE_CATEGORIES = [
  { id: 'web-dev', label: 'Web Development', icon: 'Globe' },
  { id: 'react', label: 'React', icon: 'Code' },
  { id: 'nodejs', label: 'Node.js', icon: 'Server' },
  { id: 'mern', label: 'MERN Stack', icon: 'Zap' },
  { id: 'dsa', label: 'Data Structures & Algorithms', icon: 'BookOpen' },
  { id: 'interview', label: 'Interview Preparation', icon: 'Users' },
  { id: 'system-design', label: 'System Design', icon: 'Database' },
  { id: 'ai', label: 'AI & Machine Learning', icon: 'Brain' },
  { id: 'devops', label: 'DevOps', icon: 'Settings' },
]

export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 499,
    features: [
      'Access to 5 courses',
      'Limited video content',
      '3 mock tests',
      'Basic interview questions',
      'Community support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 999,
    features: [
      'Access to all courses',
      'Full video content',
      'Unlimited mock tests',
      'All interview questions',
      'Priority support',
      'Certificates',
    ],
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 1999,
    features: [
      'Everything in Pro',
      '1-on-1 mock interviews',
      'Personalized learning path',
      'Doubt clearing sessions',
      'Job placement assistance',
      'Lifetime access',
      'Premium resources',
    ],
  },
]

export const COURSE_DIFFICULTY_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert']

export const ROLE_TYPES = {
  STUDENT: 'student',
  ADMIN: 'admin',
  INSTRUCTOR: 'instructor',
}

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
}

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
}

export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  CART_ITEMS: 'cartItems',
  DARK_MODE: 'darkMode',
  USER_PREFERENCES: 'userPreferences',
}

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password/:token',
  COURSES: '/courses',
  COURSE_DETAILS: '/course/:id',
  TUTORIALS: '/tutorials',
  TUTORIAL_DETAILS: '/tutorial/:id',
  INTERVIEW_PREP: '/interview-prep',
  MOCK_TESTS: '/mock-tests',
  MOCK_TEST_DETAILS: '/mock-tests/:id',
  DASHBOARD: '/dashboard',
  DASHBOARD_MY_COURSES: '/dashboard/my-courses',
  DASHBOARD_TESTS: '/dashboard/tests',
  DASHBOARD_SETTINGS: '/dashboard/settings',
  DASHBOARD_CERTIFICATES: '/dashboard/certificates',
  ADMIN: '/admin',
  ADMIN_COURSES: '/admin/courses',
  ADMIN_USERS: '/admin/users',
  ADMIN_PAYMENTS: '/admin/payments',
  ADMIN_ANALYTICS: '/admin/analytics',
  CHECKOUT: '/checkout',
}

export default {
  COURSE_CATEGORIES,
  PRICING_PLANS,
  COURSE_DIFFICULTY_LEVELS,
  ROLE_TYPES,
  HTTP_STATUS,
  NOTIFICATION_TYPES,
  STORAGE_KEYS,
  ROUTES,
}
