import React from 'react'
import { motion } from 'framer-motion'

const MyCoursesPage = () => {
  const courses = [
    {
      id: 1,
      title: 'React.js Mastery',
      progress: 65,
      lessons: { completed: 78, total: 120 },
    },
    {
      id: 2,
      title: 'MERN Stack Complete',
      progress: 45,
      lessons: { completed: 81, total: 180 },
    },
    {
      id: 3,
      title: 'Data Structures & Algorithms',
      progress: 30,
      lessons: { completed: 45, total: 150 },
    },
  ]

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            My Courses
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Continue learning from where you left off
          </p>
        </motion.div>

        <div className="space-y-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-card"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {course.lessons.completed} of {course.lessons.total} lessons completed
                  </p>
                </div>
                <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                  Continue Learning
                </button>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{course.progress}% complete</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MyCoursesPage
