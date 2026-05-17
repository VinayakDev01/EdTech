import React from 'react'
import { motion } from 'framer-motion'

// Placeholder pages for other routes

export const CourseDetailsPage = () => (
  <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
      <h1 className="text-4xl font-bold mb-4">Course Details</h1>
      <p className="text-gray-600">Detailed course information coming soon</p>
    </motion.div>
  </div>
)

export const TutorialsPage = () => (
  <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
      <h1 className="text-4xl font-bold mb-4">Tutorials</h1>
      <p className="text-gray-600">Learning tutorials and guides</p>
    </motion.div>
  </div>
)

export const InterviewPrepPage = () => (
  <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
      <h1 className="text-4xl font-bold mb-4">Interview Preparation</h1>
      <p className="text-gray-600">Ace your interviews with our preparation resources</p>
    </motion.div>
  </div>
)

export const MockTestsPage = () => (
  <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
      <h1 className="text-4xl font-bold mb-4">Mock Tests</h1>
      <p className="text-gray-600">Practice with our comprehensive mock tests</p>
    </motion.div>
  </div>
)

export const MockTestDetailPage = () => (
  <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
      <h1 className="text-4xl font-bold mb-4">Mock Test Details</h1>
      <p className="text-gray-600">Mock test player coming soon</p>
    </motion.div>
  </div>
)
