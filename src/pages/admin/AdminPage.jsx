import React from 'react'
import { motion } from 'framer-motion'
import { HiUsers, HiAcademicCap, HiCreditCard, HiChartBar } from 'react-icons/hi'

const AdminPage = () => {
  const adminCards = [
    { icon: HiUsers, label: 'Total Users', value: '1,234', color: 'from-blue-500 to-blue-600' },
    { icon: HiAcademicCap, label: 'Total Courses', value: '45', color: 'from-purple-500 to-purple-600' },
    { icon: HiCreditCard, label: 'Total Revenue', value: '₹45.2L', color: 'from-green-500 to-green-600' },
    { icon: HiChartBar, label: 'Conversion Rate', value: '8.5%', color: 'from-orange-500 to-orange-600' },
  ]

  const adminMenus = [
    { label: 'Manage Courses', icon: HiAcademicCap },
    { label: 'Manage Users', icon: HiUsers },
    { label: 'View Payments', icon: HiCreditCard },
    { label: 'Analytics', icon: HiChartBar },
  ]

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Manage your platform and view analytics
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {adminCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${card.color} p-6 rounded-lg text-white shadow-lg`}
            >
              <card.icon size={28} className="mb-4 opacity-80" />
              <p className="text-sm opacity-80 mb-2">{card.label}</p>
              <p className="text-3xl font-bold">{card.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Admin Menu */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {adminMenus.map((menu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-card hover:shadow-card-lg cursor-pointer transition-all"
            >
              <menu.icon className="text-primary-600 dark:text-primary-400 mb-4" size={32} />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {menu.label}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminPage
