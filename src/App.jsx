import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider, useDispatch, useSelector } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import store from './redux/store'
import { setDarkMode } from './redux/slices/uiSlice'

// Components
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'

// Pages
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import CoursesPage from './pages/CoursesPage'
import {
  CourseDetailsPage,
  TutorialsPage,
  InterviewPrepPage,
  MockTestsPage,
  MockTestDetailPage,
} from './pages'
import DashboardPage from './pages/dashboard/DashboardPage'
import MyCoursesPage from './pages/dashboard/MyCoursesPage'
import TestsPage from './pages/dashboard/TestsPage'
import SettingsPage from './pages/dashboard/SettingsPage'
import AdminPage from './pages/admin/AdminPage'

// Routes
import ProtectedRoute from './routes/ProtectedRoute'

// Utilities
import { ROUTES } from './constants'

function AppContent() {
  const dispatch = useDispatch()
  const darkMode = useSelector((state) => state.ui.darkMode)

  // Initialize dark mode from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'
    if (savedDarkMode) {
      dispatch(setDarkMode(true))
      document.documentElement.classList.add('dark')
    }
  }, [dispatch])

  // Apply dark mode to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.SIGNUP} element={<SignupPage />} />
            <Route path={ROUTES.COURSES} element={<CoursesPage />} />
            <Route path={ROUTES.COURSE_DETAILS} element={<CourseDetailsPage />} />
            <Route path={ROUTES.TUTORIALS} element={<TutorialsPage />} />
            <Route path={ROUTES.INTERVIEW_PREP} element={<InterviewPrepPage />} />
            <Route path={ROUTES.MOCK_TESTS} element={<MockTestsPage />} />
            <Route path={ROUTES.MOCK_TEST_DETAILS} element={<MockTestDetailPage />} />

            {/* Protected Routes - Dashboard */}
            <Route
              path={ROUTES.DASHBOARD}
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.DASHBOARD_MY_COURSES}
              element={
                <ProtectedRoute>
                  <MyCoursesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.DASHBOARD_TESTS}
              element={
                <ProtectedRoute>
                  <TestsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.DASHBOARD_SETTINGS}
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path={ROUTES.ADMIN}
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminPage />
                </ProtectedRoute>
              }
            />

            {/* 404 Route */}
            <Route path="*" element={<div>404 - Page Not Found</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster position="top-right" />
    </Router>
  )
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}

export default App
