import React from 'react'
import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi'

/**
 * ProgressBar Component
 * Display progress with percentage
 */
const ProgressBar = ({ percentage = 0, color = 'primary', showLabel = true }) => {
  const colors = {
    primary: 'from-primary-500 to-primary-600',
    secondary: 'from-secondary-500 to-secondary-600',
    success: 'from-green-500 to-green-600',
    warning: 'from-yellow-500 to-yellow-600',
    danger: 'from-red-500 to-red-600',
  }

  return (
    <div className="space-y-2">
      <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full bg-gradient-to-r ${colors[color]}`}
        />
      </div>
      {showLabel && (
        <p className="text-sm text-slate-600 dark:text-slate-400">{percentage}% complete</p>
      )}
    </div>
  )
}

/**
 * Rating Component
 * Display star ratings
 */
const Rating = ({ value = 0, maxValue = 5, size = 'md', interactive = false, onRate }) => {
  const sizes = {
    sm: 16,
    md: 20,
    lg: 24,
    xl: 28,
  }

  const stars = Array.from({ length: maxValue }).map((_, index) => index + 1)

  return (
    <div className="flex gap-1">
      {stars.map((star) => (
        <button
          key={star}
          onClick={() => interactive && onRate && onRate(star)}
          disabled={!interactive}
          className={interactive ? 'cursor-pointer' : 'cursor-default'}
        >
          <HiStar
            size={sizes[size]}
            className={
              star <= Math.round(value)
                ? 'text-yellow-400 fill-current'
                : 'text-slate-300 dark:text-slate-600'
            }
          />
        </button>
      ))}
    </div>
  )
}

/**
 * Stats Grid Component
 * Display statistics in a grid
 */
const StatsGrid = ({ stats }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ staggerChildren: 0.1 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-card"
        >
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{stat.label}</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            {stat.value}
          </p>
          {stat.change && (
            <p className={`text-sm ${stat.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change > 0 ? '+' : ''}{stat.change}%
            </p>
          )}
        </motion.div>
      ))}
    </motion.div>
  )
}

export { ProgressBar, Rating, StatsGrid }
