import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  courses: [],
  filteredCourses: [],
  selectedCourse: null,
  isLoading: false,
  error: null,
  filters: {
    category: null,
    priceRange: [0, 10000],
    rating: 0,
    searchQuery: '',
  },
  myPurchasedCourses: [],
}

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    // Fetch courses
    fetchCoursesStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    fetchCoursesSuccess: (state, action) => {
      state.isLoading = false
      state.courses = action.payload
      state.filteredCourses = action.payload
    },
    fetchCoursesFailure: (state, action) => {
      state.isLoading = false
      state.error = action.payload
    },

    // Fetch single course
    fetchCourseStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    fetchCourseSuccess: (state, action) => {
      state.isLoading = false
      state.selectedCourse = action.payload
    },
    fetchCourseFailure: (state, action) => {
      state.isLoading = false
      state.error = action.payload
    },

    // Set filters
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.filteredCourses = filterCourses(state.courses, state.filters)
    },

    // Search courses
    searchCourses: (state, action) => {
      state.filters.searchQuery = action.payload
      state.filteredCourses = filterCourses(state.courses, state.filters)
    },

    // Fetch purchased courses
    fetchPurchasedCoursesStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    fetchPurchasedCoursesSuccess: (state, action) => {
      state.isLoading = false
      state.myPurchasedCourses = action.payload
    },
    fetchPurchasedCoursesFailure: (state, action) => {
      state.isLoading = false
      state.error = action.payload
    },

    // Add to purchased courses
    addToPurchasedCourses: (state, action) => {
      const courseExists = state.myPurchasedCourses.find(
        (course) => course.id === action.payload.id
      )
      if (!courseExists) {
        state.myPurchasedCourses.push(action.payload)
      }
    },

    clearError: (state) => {
      state.error = null
    },
  },
})

// Helper function to filter courses
const filterCourses = (courses, filters) => {
  return courses.filter((course) => {
    const matchesCategory = !filters.category || course.category === filters.category
    const matchesPrice =
      course.price >= filters.priceRange[0] && course.price <= filters.priceRange[1]
    const matchesRating = course.rating >= filters.rating
    const matchesSearch =
      !filters.searchQuery ||
      course.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(filters.searchQuery.toLowerCase())

    return matchesCategory && matchesPrice && matchesRating && matchesSearch
  })
}

export const {
  fetchCoursesStart,
  fetchCoursesSuccess,
  fetchCoursesFailure,
  fetchCourseStart,
  fetchCourseSuccess,
  fetchCourseFailure,
  setFilters,
  searchCourses,
  fetchPurchasedCoursesStart,
  fetchPurchasedCoursesSuccess,
  fetchPurchasedCoursesFailure,
  addToPurchasedCourses,
  clearError,
} = coursesSlice.actions

export default coursesSlice.reducer
