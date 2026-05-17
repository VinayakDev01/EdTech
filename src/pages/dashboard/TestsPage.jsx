import React from 'react'
import { motion } from 'framer-motion'

const TestsPage = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            My Mock Tests
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Track your test performance and progress
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white dark:bg-slate-900 rounded-lg shadow-card p-8 text-center"
        >
          <p className="text-slate-600 dark:text-slate-400 mb-4">No tests attempted yet</p>
          <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            Attempt a Test
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default TestsPage
