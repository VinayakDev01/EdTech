import React from 'react'
import { motion } from 'framer-motion'

/**
 * Skeleton Loader Component
 * Shows loading state while data is being fetched
 */
const Skeleton = ({ width = 'w-full', height = 'h-4', className = '' }) => {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className={`bg-slate-200 dark:bg-slate-800 rounded ${width} ${height} ${className}`}
    />
  )
}

export default Skeleton
