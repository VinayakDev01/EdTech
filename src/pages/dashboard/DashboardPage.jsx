import React from 'react'
import { motion } from 'framer-motion'
import { HiUser, HiLogout, HiCog } from 'react-icons/hi'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants'
import Button from '../../components/ui/Button'

const DashboardPage = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { myPurchasedCourses } = useSelector((state) => state.courses)

  const dashboardCards = [
    { label: 'Enrolled Courses', value: '5', color: 'from-primary-500 to-primary-600' },
    { label: 'Completed Courses', value: '2', color: 'from-green-500 to-green-600' },
    { label: 'Tests Attempted', value: '15', color: 'from-blue-500 to-blue-600' },
    { label: 'Learning Streak', value: '12 days', color: 'from-orange-500 to-orange-600' },
  ]

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Continue your learning journey
          </p>
        </motion.div>

        {/* Dashboard Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {dashboardCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${card.color} p-6 rounded-lg text-white shadow-lg`}
            >
              <p className="text-sm opacity-80 mb-2">{card.label}</p>
              <p className="text-3xl font-bold">{card.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to={ROUTES.DASHBOARD_MY_COURSES}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-card hover:shadow-card-lg cursor-pointer transition-all"
            >
              <HiUser className="text-primary-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">My Courses</h3>
              <p className="text-slate-600 dark:text-slate-400">View and continue learning</p>
            </motion.div>
          </Link>

          <Link to={ROUTES.DASHBOARD_TESTS}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-card hover:shadow-card-lg cursor-pointer transition-all"
            >
              <HiCog className="text-secondary-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Mock Tests</h3>
              <p className="text-slate-600 dark:text-slate-400">Practice and assess yourself</p>
            </motion.div>
          </Link>

          <Link to={ROUTES.DASHBOARD_SETTINGS}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-card hover:shadow-card-lg cursor-pointer transition-all"
            >
              <HiLogout className="text-orange-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Settings</h3>
              <p className="text-slate-600 dark:text-slate-400">Manage your account</p>
            </motion.div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
